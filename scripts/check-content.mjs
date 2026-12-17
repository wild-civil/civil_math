#!/usr/bin/env node
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const contentDir = join(root, 'src/content/knowledge');
const publicDir = join(root, 'public');
const argv = process.argv.slice(2);
const checkUrls = argv.includes('--urls');
const target = argv.find((arg) => arg.startsWith('--only='))?.slice('--only='.length);

const errors = [];
const warnings = [];
const notices = [];
const checkedUrls = new Map();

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

async function checkLiveUrl(url, file, label) {
  if (checkedUrls.has(url)) return checkedUrls.get(url);
  let ok = false;
  let limited = false;
  let statusText = 'network error';
  for (const method of ['HEAD', 'GET']) {
    try {
      const response = await fetch(url, { method, redirect: 'follow', signal: AbortSignal.timeout(12000) });
      statusText = String(response.status);
      if (response.status < 400) ok = true;
      if (response.status === 401 || response.status === 403 || response.status === 405 || response.status === 429 || response.status === 511) limited = true;
      if (method === 'HEAD' && (response.status === 403 || response.status === 405)) continue;
      break;
    } catch {
      if (method === 'GET') break;
    }
  }
  if (!ok && limited) addNotice(file, `${label} URL 被站点访问策略拦截，需人工确认：${url}（${statusText}）`);
  else if (!ok) addWarning(file, `${label} URL 可能无法访问：${url}（${statusText}）`);
  checkedUrls.set(url, ok || limited);
  return ok || limited;
}

function extractMarkdownBody(source) {
  return source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
}

function checkLocalLinks(file, body, ids) {
  const imagePattern = /(?:!\[[^\]]*\]\(|<img[^>]+src=["'])([^)"']+)/g;
  for (const match of body.matchAll(imagePattern)) {
    const target = match[1];
    if (!target.startsWith('/images/')) continue;
    const full = join(publicDir, target.slice(1));
    if (!existsSync(full)) addError(file, `图片不存在：${target}`);
  }

  const knowledgePattern = /\]\(\/knowledge\/([^)#]+)(?:#[^)]*)?\)/g;
  for (const match of body.matchAll(knowledgePattern)) {
    const id = match[1].replace(/\/$/, '');
    if (id && !ids.has(id)) addError(file, `内部文章链接目标不存在：${id}`);
  }
}

const allFiles = walk(contentDir);
const allSources = allFiles.map((file) => ({ file, source: readFileSync(file, 'utf8') }));
const ids = new Set(allSources
  .filter(({ source }) => isPublishedStatus(parseFrontmatter(source)?.status))
  .map(({ file }) => file.slice(contentDir.length + 1, -3).replace(/\\/g, '/')));
const files = allFiles.filter((file) => !target || file.includes(target));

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
  if (!frontmatter.branches.length) addError(rel, '缺少 branches');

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
      if (checkUrls && validUrl(item.url)) await checkLiveUrl(item.url, rel, label);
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

console.log(`内容检查：${files.length} 篇文章${checkUrls ? '（含在线 URL 检查）' : ''}`);
console.log(`错误 ${errors.length}，警告 ${warnings.length}，人工确认 ${notices.length}`);
for (const error of errors) console.error(`  ✗ ${error}`);
for (const warning of warnings) console.warn(`  ! ${warning}`);
for (const notice of notices) console.info(`  · ${notice}`);
if (errors.length) process.exit(1);

if (import.meta.url === pathToFileURL(resolve(process.argv[1] || '')).href) {
  // Entry point guard for direct execution.
}
