#!/usr/bin/env node
/**
 * 文章结构审计（当前只报告、不阻断）。
 * 用法：npm run check:structure [-- --verbose]
 * 标准见 docs/content-authoring-guide.md 第十五节。
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const contentDir = join(root, 'src/content/knowledge');
const verbose = process.argv.includes('--verbose');
const stages = ['小学', '初中', '高中', '本科', '硕士'];

const sections = [
  { key: 'intro', label: '引子', strict: /^引子(?:$|[：:（(])/, loose: /^引子/ },
  { key: 'myth', label: '常见误区', strict: /^常见误区(?:$|[：:（(])/, loose: /(?:常见误区|易错点)/ },
  { key: 'map', label: '知识脉络', strict: /^知识脉络$/, loose: /知识脉络/ },
  { key: 'forward', label: '向前连接', strict: /^向前连接(?:$|[：:（(])/, loose: /(?:向前连接|下一步)/ },
  { key: 'exercise', label: '练习', strict: /^练习(?:$|[：:（(])/, loose: /^(?:练习|习题|自测)/ },
  { key: 'think', label: '想一想', strict: /^想一想$/, loose: /^(?:想一想|思考题)/ },
];

function walk(dir) {
  const out = [];
  for (const item of readdirSync(dir)) {
    const full = join(dir, item);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (full.endsWith('.md')) out.push(full);
  }
  return out;
}

function inlineArray(value) {
  const text = (value || '').trim();
  if (!text.startsWith('[') || !text.endsWith(']')) return [];
  return text.slice(1, -1).split(',').map((item) => item.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
}

function parseFrontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return null;
  const lines = match[1].split(/\r?\n/);
  const scalar = (key) => {
    const line = lines.find((item) => item.startsWith(`${key}:`));
    return line ? line.slice(key.length + 1).trim().replace(/^['"]|['"]$/g, '') : '';
  };
  return {
    status: scalar('status'),
    stages: inlineArray(lines.find((item) => item.startsWith('stages:'))?.slice('stages:'.length) || ''),
    body: source.slice(match[0].length),
  };
}

function normalizeHeading(text) {
  return text
    .replace(/^#+\s*/, '')
    .replace(/^\d+[.、]\s*/, '')
    .replace(/[*_`]/g, '')
    .trim();
}

function extractH2(body) {
  const headings = [];
  let inFence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = line.match(/^##\s+(.+)$/);
    if (match) headings.push(normalizeHeading(match[1]));
  }
  return headings;
}

const files = walk(contentDir);
const articles = [];
for (const file of files) {
  const source = readFileSync(file, 'utf8');
  const frontmatter = parseFrontmatter(source);
  if (!frontmatter || (frontmatter.status !== 'ready' && frontmatter.status !== 'checked')) continue;
  const headings = extractH2(frontmatter.body);
  const present = {};
  const variants = [];
  for (const section of sections) {
    present[section.key] = headings.some((heading) => section.strict.test(heading));
  }
  for (const heading of headings) {
    for (const section of sections) {
      if (section.loose.test(heading) && !section.strict.test(heading)) {
        variants.push({ heading, expected: section.label });
      }
    }
  }
  articles.push({
    id: relative(contentDir, file).replace(/\\/g, '/').replace(/\.md$/, ''),
    stages: frontmatter.stages,
    headings,
    present,
    variants,
  });
}

const warnings = [];

for (const article of articles) {
  if (article.headings.length < 3) warnings.push(`${article.id}: H2 少于 3 个（当前 ${article.headings.length} 个）`);
  if (!article.present.exercise) warnings.push(`${article.id}: 缺少「练习」小节`);
  for (const variant of article.variants) {
    warnings.push(`${article.id}: 标题「${variant.heading}」建议统一为「${variant.expected}」`);
  }
}

const rows = stages.map((stage) => {
  const list = articles.filter((article) => article.stages.includes(stage));
  const cells = sections.map((section) => {
    const count = list.filter((article) => article.present[section.key]).length;
    return `${count}/${list.length}`;
  });
  return { stage, count: list.length, cells };
});

function pad(text, width) {
  // 中文字符按 2 列宽对齐。
  const visualWidth = [...text].reduce((sum, char) => sum + (char.charCodeAt(0) > 255 ? 2 : 1), 0);
  return text + ' '.repeat(Math.max(0, width - visualWidth));
}

console.log(`结构检查（只报告，不阻断）：${articles.length} 篇已发布文章，规范见 docs/content-authoring-guide.md 第十五节`);
console.log('');
const header = ['学段', '篇数', ...sections.map((section) => section.label)];
console.log(header.map((item, index) => pad(item, index < 2 ? 6 : 10)).join(' '));
console.log(rows.map((row) => [row.stage, String(row.count), ...row.cells].map((item, index) => pad(item, index < 2 ? 6 : 10)).join(' ')).join('\n'));
console.log('');
console.log('说明：一篇文章可标多个学段，篇次会重复；单元格为「含该小节的文章数 / 该学段文章数」。');
console.log('');
const totals = sections.map((section) => {
  const count = articles.filter((article) => article.present[section.key]).length;
  return `${section.label} ${count}/${articles.length}`;
});
console.log(`全站覆盖：${totals.join(' · ')}`);
console.log(`结构提示：${warnings.length} 项（当前不阻断构建）`);
for (const warning of warnings) console.warn(`  ! ${warning}`);
console.log(`「想一想」小节覆盖：${articles.filter((article) => article.present.think).length}/${articles.length}（新写或改写的文章应按第十五节模板补一个「想一想」，只报告不阻断）`);

if (verbose) {
  console.log('');
  console.log('按篇缺口清单（练习为必查项，其余为模板建议）：');
  for (const article of articles) {
    const missing = sections.filter((section) => section.key !== 'exercise' && section.key !== 'think' && !article.present[section.key]).map((section) => section.label);
    if (missing.length) console.log(`  ${article.id}: 缺 ${missing.join('、')}`);
  }
}
