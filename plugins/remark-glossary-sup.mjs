import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// glossary.ts 是 TypeScript，且 Vite 会把 astro.config.mjs 连同本地 remark 插件一起打包，
// 因此这里不用动态 import，直接读源文件按行提取术语，保证术语表仍是唯一数据源。
const source = readFileSync(resolve(process.cwd(), 'src/data/glossary.ts'), 'utf8');
const terms = [];
for (const line of source.split('\n')) {
  const zh = line.match(/zh:\s*'([^']+)'/);
  const en = line.match(/en:\s*'([^']+)'/);
  if (zh && en) terms.push({ zh: zh[1], en: en[1] });
}
// 长词优先，避免「函数」抢在「函数值」之前命中。
terms.sort((a, b) => b.zh.length - a.zh.length);

// 每篇最多标 8 个；只在正文里反复出现（≥2 次）的术语才算本篇主题词，避免偶然提到的词被误标。
const MAX_SUP_PER_ARTICLE = 8;
const MIN_OCCURRENCES = 2;

// 代码块、链接、标题、公式、admonition 标题一律不碰。
const ALLOWED_PARENTS = new Set(['paragraph', 'strong', 'emphasis', 'tableCell']);
const SKIP_NODES = new Set([
  'code', 'inlineCode', 'link', 'linkReference', 'image', 'imageReference',
  'html', 'inlineMath', 'math', 'heading', 'yaml', 'definition', 'footnoteDefinition',
]);

function isAdmonitionTitle(node) {
  const cls = node?.data?.hProperties?.className;
  return node?.data?.hName === 'summary' || (Array.isArray(cls) && cls.includes('admonition-title'));
}

function isSkipped(node) {
  return SKIP_NODES.has(node.type) || Boolean(node.data?.directiveLabel) || isAdmonitionTitle(node);
}

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function occurrences(text, needle) {
  let count = 0;
  let pos = 0;
  while ((pos = text.indexOf(needle, pos)) !== -1) {
    count += 1;
    pos += needle.length;
  }
  return count;
}

function collectText(node) {
  if (!node || typeof node !== 'object' || isSkipped(node)) return '';
  if (node.type === 'text') return node.value || '';
  return (node.children ?? []).map(collectText).join('');
}

function buildIndex(candidates) {
  const index = new Map();
  for (const term of candidates) {
    const key = term.zh[0];
    if (!index.has(key)) index.set(key, []);
    index.get(key).push(term);
  }
  return index;
}

function annotate(value, state) {
  const out = [];
  let buffer = '';
  let i = 0;
  while (i < value.length) {
    const hit = (state.index.get(value[i]) ?? []).find((term) => value.startsWith(term.zh, i));
    if (hit) {
      if (!state.seen.has(hit.zh) && state.remaining > 0) {
        state.seen.add(hit.zh);
        state.remaining -= 1;
        if (buffer) {
          out.push({ type: 'text', value: buffer });
          buffer = '';
        }
        out.push({ type: 'text', value: hit.zh });
        out.push({ type: 'html', value: `<sup class="term-en">${escapeHtml(hit.en)}</sup>` });
      } else {
        buffer += hit.zh;
      }
      i += hit.zh.length;
    } else {
      buffer += value[i];
      i += 1;
    }
  }
  if (buffer) out.push({ type: 'text', value: buffer });
  return out.length ? out : [{ type: 'text', value }];
}

function transform(node, state) {
  if (!node || typeof node !== 'object' || !Array.isArray(node.children) || isSkipped(node)) return;
  const children = [];
  for (const child of node.children) {
    if (child.type === 'text' && ALLOWED_PARENTS.has(node.type)) {
      children.push(...annotate(child.value, state));
    } else {
      transform(child, state);
      children.push(child);
    }
  }
  node.children = children;
}

export default function remarkGlossarySup() {
  return (tree) => {
    const bodyText = collectText(tree);
    const candidates = terms.filter((term) => occurrences(bodyText, term.zh) >= MIN_OCCURRENCES);
    transform(tree, {
      index: buildIndex(candidates),
      seen: new Set(),
      remaining: MAX_SUP_PER_ARTICLE,
    });
  };
}
