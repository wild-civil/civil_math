#!/usr/bin/env node
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const contentDir = join(root, 'src/content/knowledge');
const publicDir = join(root, 'public');
const cacheFile = join(root, '.cache/links.json');
const argv = process.argv.slice(2);
const checkUrls = argv.includes('--urls');
const refreshCache = argv.includes('--refresh');
const target = argv.find((arg) => arg.startsWith('--only='))?.slice('--only='.length);
const concurrency = Math.max(1, Number(argv.find((arg) => arg.startsWith('--concurrency='))?.slice('--concurrency='.length)) || 10);
const cacheTtlMs = 7 * 24 * 60 * 60 * 1000;
const networkCacheTtlMs = 60 * 60 * 1000;
const requestTimeoutMs = 12000;
const limitedStatuses = new Set([401, 403, 405, 429, 511]);

const { BRANCH_NAMES } = await import(new URL('../src/data/branches.ts', import.meta.url).href);
const { BRANCH_PATHS } = await import(new URL('../src/data/branch-paths.ts', import.meta.url).href);
const branchSet = new Set(BRANCH_NAMES);

const errors = [];
const warnings = [];
const notices = [];
const urlRefs = new Map();

function walk(dir) {
  const out = [];
  for (const item of readdirSync(dir)) {
    const full = join(dir, item);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (full.endsWith('.md')) out.push(full);
  }
  return out;
}

function unquote(value) {
  const text = (value || '').trim();
  if ((text.startsWith('"') && text.endsWith('"')) || (text.startsWith("'") && text.endsWith("'"))) {
    return text.slice(1, -1);
  }
  return text;
}

function inlineArray(value) {
  const text = (value || '').trim();
  if (!text.startsWith('[') || !text.endsWith(']')) return [];
  return text.slice(1, -1).split(',').map(unquote).filter(Boolean);
}

function parseBlockList(lines, key) {
  const start = lines.findIndex((line) => line.trim() === `${key}:`);
  if (start < 0) return [];
  const items = [];
  let current = null;
  for (let i = start + 1; i < lines.length; i += 1) {
    const line = lines[i];
    if (line && !/^\s/.test(line)) break;
    const itemMatch = line.match(/^\s+-\s+title:\s*(.*)$/);
    if (itemMatch) {
      if (current) items.push(current);
      current = { title: unquote(itemMatch[1]), url: '', note: '' };
      continue;
    }
    if (!current) continue;
    const field = line.match(/^\s+(title|url|note):\s*(.*)$/);
    if (field) current[field[1]] = unquote(field[2]);
  }
  if (current) items.push(current);
  return items;
}

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return null;
  const lines = match[1].split(/\r?\n/);
  const scalar = (key) => {
    const line = lines.find((item) => item.startsWith(`${key}:`));
    return line ? unquote(line.slice(key.length + 1)) : '';
  };
  return {
    lines,
    title: scalar('title'),
    description: scalar('description'),
    status: scalar('status'),
    stages: inlineArray(lines.find((item) => item.startsWith('stages:'))?.slice('stages:'.length) || ''),
    branches: inlineArray(lines.find((item) => item.startsWith('branches:'))?.slice('branches:'.length) || ''),
    prerequisites: inlineArray(lines.find((item) => item.startsWith('prerequisites:'))?.slice('prerequisites:'.length) || ''),
    next: inlineArray(lines.find((item) => item.startsWith('next:'))?.slice('next:'.length) || ''),
    previousArticle: scalar('previousArticle'),
    nextArticle: scalar('nextArticle'),
    references: parseBlockList(lines, 'references'),
    recommendedReading: parseBlockList(lines, 'recommendedReading'),
  };
}

function isPublishedStatus(status) {
  return status === 'ready' || status === 'checked';
}

function addError(file, message) {
  errors.push(`${file}: ${message}`);
}

function addWarning(file, message) {
  warnings.push(`${file}: ${message}`);
}

function addNotice(file, message) {
  notices.push(`${file}: ${message}`);
}

function validUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function extractMarkdownBody(source) {
  return source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}

function checkLocalLinks(file, body, ids) {
  const imagePattern = /(?:!\[[^\]]*\]\(|<img[^>]+src=["'])([^)"']+)/g;
  for (const match of body.matchAll(imagePattern)) {
    const targetPath = match[1];
    if (!targetPath.startsWith('/images/')) continue;
    const full = join(publicDir, targetPath.slice(1));
    if (!existsSync(full)) addError(file, `图片不存在：${targetPath}`);
  }

  const knowledgePattern = /\]\(\/knowledge\/([^)#]+)(?:#[^)]*)?\)/g;
  for (const match of body.matchAll(knowledgePattern)) {
    const id = match[1].replace(/\/$/, '');
    if (id && !ids.has(id)) addError(file, `内部文章链接目标不存在：${id}`);
  }
}

function loadLinkCache() {
  if (refreshCache || !existsSync(cacheFile)) return {};
  try {
    const parsed = JSON.parse(readFileSync(cacheFile, 'utf8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveLinkCache(cache) {
  try {
    mkdirSync(dirname(cacheFile), { recursive: true });
    writeFileSync(cacheFile, `${JSON.stringify(cache, null, 2)}\n`);
  } catch (error) {
    console.warn(`  ! 链接缓存写入失败：${error instanceof Error ? error.message : error}`);
  }
}

async function probeUrl(url) {
  let networkError = '';
  for (let attempt = 0; attempt < 2; attempt += 1) {
    for (const method of ['HEAD', 'GET']) {
      try {
        const response = await fetch(url, {
          method,
          redirect: 'follow',
          signal: AbortSignal.timeout(requestTimeoutMs),
          headers: { 'user-agent': 'Mozilla/5.0 (compatible; civil-math-link-check/1.0)' },
        });
        const status = response.status;
        if (method === 'HEAD' && (status === 403 || status === 405)) continue;
        if (status < 400) return { kind: 'ok', code: String(status) };
        if (limitedStatuses.has(status)) return { kind: 'limited', code: String(status) };
        if (status >= 500 && attempt === 0) {
          networkError = `HTTP ${status}`;
          break;
        }
        return { kind: 'warning', code: String(status) };
      } catch (error) {
        networkError = error instanceof Error ? error.name : 'network error';
      }
    }
  }
  return { kind: 'network', code: networkError || 'network error' };
}

async function checkLiveUrls(queue) {
  const cache = loadLinkCache();
  const now = Date.now();
  const results = new Map();
  const pending = [];
  let cachedCount = 0;

  for (const url of queue.keys()) {
    const entry = cache[url];
    const ttl = entry?.kind === 'network' ? networkCacheTtlMs : cacheTtlMs;
    if (entry && typeof entry.checkedAt === 'number' && now - entry.checkedAt < ttl && entry.kind) {
      results.set(url, entry);
      cachedCount += 1;
    } else {
      pending.push(url);
    }
  }

  let cursor = 0;
  let cacheDirty = false;
  const worker = async () => {
    while (cursor < pending.length) {
      const url = pending[cursor];
      cursor += 1;
      const result = await probeUrl(url);
      results.set(url, result);
      cache[url] = { ...result, checkedAt: Date.now() };
      cacheDirty = true;
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, pending.length) }, () => worker()));

  for (const [url, refs] of queue) {
    const result = results.get(url) ?? { kind: 'network', code: 'network error' };
    const [ref] = refs;
    if (result.kind === 'ok') continue;
    if (result.kind === 'limited') {
      addNotice(ref.file, `${ref.label} URL 被站点访问策略拦截，需人工确认：${url}（${result.code}）`);
    } else if (result.kind === 'network') {
      addWarning(ref.file, `${ref.label} URL 网络不可达（已重试）：${url}（${result.code}）`);
    } else {
      addWarning(ref.file, `${ref.label} URL 可能无法访问：${url}（${result.code}）`);
    }
  }

  if (cacheDirty) saveLinkCache(cache);
  console.log(`在线 URL：唯一链接 ${queue.size} 个，命中缓存 ${cachedCount} 个，本次请求 ${pending.length} 个（并发 ${concurrency}）`);
}

const allFiles = walk(contentDir);
const allSources = allFiles.map((file) => ({ file, source: readFileSync(file, 'utf8') }));
const ids = new Set(allSources
  .filter(({ source }) => isPublishedStatus(parseFrontmatter(source)?.status))
  .map(({ file }) => file.slice(contentDir.length + 1, -3).replace(/\\/g, '/')));
const files = allFiles.filter((file) => !target || file.includes(target));

const articleBranches = new Map();
for (const { file, source } of allSources) {
  const frontmatter = parseFrontmatter(source);
  if (!frontmatter || !isPublishedStatus(frontmatter.status)) continue;
  const id = file.slice(contentDir.length + 1, -3).replace(/\\/g, '/');
  articleBranches.set(id, frontmatter.branches);
}
for (const branch of BRANCH_NAMES) {
  const steps = BRANCH_PATHS[branch];
  if (!Array.isArray(steps) || steps.length === 0) {
    addError('src/data/branch-paths.ts', `缺少分支「${branch}」的学习路线`);
    continue;
  }
  const seen = new Set();
  let stepNumber = 0;
  for (const step of steps) {
    stepNumber += 1;
    if (!step?.title) addError('src/data/branch-paths.ts', `分支「${branch}」第 ${stepNumber} 步缺少标题`);
    if (!Array.isArray(step?.articles) || step.articles.length === 0) {
      addError('src/data/branch-paths.ts', `分支「${branch}」第 ${stepNumber} 步没有文章`);
      continue;
    }
    for (const id of step.articles) {
      if (!ids.has(id)) addError('src/data/branch-paths.ts', `学习路线指向不存在或未发布的文章：${id}（分支「${branch}」第 ${stepNumber} 步）`);
      if (seen.has(id)) addWarning('src/data/branch-paths.ts', `分支「${branch}」的学习路线重复列出文章：${id}`);
      seen.add(id);
    }
  }
  for (const [id, branchList] of articleBranches) {
    if (branchList.includes(branch) && !seen.has(id)) {
      addWarning('src/data/branch-paths.ts', `分支「${branch}」的文章未纳入学习路线：${id}`);
    }
  }
}
for (const branch of Object.keys(BRANCH_PATHS)) {
  if (!branchSet.has(branch)) addError('src/data/branch-paths.ts', `学习路线包含未登记的分支：${branch}`);
}

for (const { file, source } of allSources) {
  if (target && !file.includes(target)) continue;
  const rel = file.slice(root.length + 1).replace(/\\/g, '/');
  const frontmatter = parseFrontmatter(source);
  if (!frontmatter) {
    addError(rel, '缺少 frontmatter');
    continue;
  }
  if (!isPublishedStatus(frontmatter.status)) continue;

  if (!frontmatter.title) addError(rel, '缺少 title');
  if (!frontmatter.description) addError(rel, '缺少 description');
  if (!frontmatter.stages.length) addError(rel, '缺少 stages');
  if (!frontmatter.branches.length) {
    addError(rel, '缺少 branches');
  } else {
    for (const branch of frontmatter.branches) {
      if (!branchSet.has(branch)) addError(rel, `branches 含未登记分支：${branch}（可选：${BRANCH_NAMES.join('、')}）`);
    }
    if (new Set(frontmatter.branches).size !== frontmatter.branches.length) addWarning(rel, 'branches 存在重复项');
  }

  if (frontmatter.references.length < 2) addWarning(rel, '参考资料少于 2 条');
  if (frontmatter.recommendedReading.length < 1) addWarning(rel, '推荐阅读少于 1 条');

  for (const group of [['参考资料', frontmatter.references], ['推荐阅读', frontmatter.recommendedReading]]) {
    const [label, items] = group;
    const seen = new Set();
    for (const item of items) {
      if (!item.title) addError(rel, `${label} 缺少 title`);
      if (!validUrl(item.url)) addError(rel, `${label} URL 无效：${item.url || '(空)'}`);
      if (label === '推荐阅读' && !item.note) addError(rel, `${label} 缺少 note：${item.title}`);
      if (item.url && seen.has(item.url)) addWarning(rel, `${label} URL 重复：${item.url}`);
      if (item.url) seen.add(item.url);
      if (checkUrls && validUrl(item.url)) {
        if (!urlRefs.has(item.url)) urlRefs.set(item.url, []);
        urlRefs.get(item.url).push({ file: rel, label });
      }
    }
  }

  for (const key of ['previousArticle', 'nextArticle']) {
    const value = frontmatter[key];
    if (value && !ids.has(value)) addError(rel, `${key} 指向的 article 不存在：${value}`);
  }

  const body = extractMarkdownBody(source);
  checkLocalLinks(rel, body, ids);
  for (const match of body.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)) {
    const label = match[1].replace(/<[^>]+>/g, '').trim();
    if (label.includes('$') || label.length > 40) {
      addError(rel, `答案折叠标题疑似写了答案：${label.slice(0, 40)}`);
    }
  }
}

if (checkUrls) await checkLiveUrls(urlRefs);

console.log(`内容检查：${files.length} 篇文章${checkUrls ? '（含在线 URL 检查）' : ''}`);
console.log(`错误 ${errors.length}，警告 ${warnings.length}，人工确认 ${notices.length}`);
for (const error of errors) console.error(`  ✗ ${error}`);
for (const warning of warnings) console.warn(`  ! ${warning}`);
for (const notice of notices) console.info(`  · ${notice}`);
if (errors.length) process.exit(1);

if (import.meta.url === pathToFileURL(resolve(process.argv[1] || '')).href) {
  // Entry point guard for direct execution.
}
