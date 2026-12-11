import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const contentDir = join(root, 'src/content/knowledge');
const glossarySource = readFileSync(join(root, 'src/data/glossary.ts'), 'utf8');
const compiled = ts.transpileModule(glossarySource, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const glossaryModule = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const glossary = glossaryModule.glossary;

function walk(dir) {
  const out = [];
  for (const item of readdirSync(dir)) {
    const full = join(dir, item);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (full.endsWith('.md')) out.push(full);
  }
  return out;
}

const seenTerms = new Map();
for (const file of walk(contentDir)) {
  const source = readFileSync(file, 'utf8');
  const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  const rel = file.slice(root.length + 1).replace(/\\/g, '/');
  for (const item of glossary) {
    const needles = [item.zh, ...(item.aliases ?? [])];
    const found = needles.some((needle) => needle && body.includes(needle));
    if (!found) continue;
    const englishPresent = item.en.split('/')[0].trim() && body.toLocaleLowerCase().includes(item.en.split('/')[0].trim().toLocaleLowerCase());
    if (!seenTerms.has(item.zh)) seenTerms.set(item.zh, { item, files: [], englishPresent });
    seenTerms.get(item.zh).files.push(rel);
    if (englishPresent) seenTerms.get(item.zh).englishPresent = true;
  }
}

const terms = [...seenTerms.values()].sort((a, b) => a.item.zh.localeCompare(b.item.zh, 'zh-CN'));
console.log(`术语检查：${glossary.length} 条标准译名，文章中触发 ${terms.length} 条`);
for (const { item, files, englishPresent } of terms) {
  const hint = englishPresent ? '已有英文' : '建议在首次出现处补英文';
  console.log(`  ${item.zh} → ${item.en}（${hint}；${files.length} 篇）`);
}
