import katex from 'katex';

const SKIP_TAGS = /<(script|style|pre|code)\b/i;
const MATH_PATTERN = /\$\$([\s\S]+?)\$\$|(?<!\\)\$([^$\n]+?)(?<!\\)\$/g;

function renderMath(text) {
  return text.replace(MATH_PATTERN, (whole, displayTex, inlineTex) => {
    const tex = (displayTex ?? inlineTex ?? '').trim();
    if (!tex) return whole;
    try {
      return katex.renderToString(tex, {
        displayMode: displayTex !== undefined,
        throwOnError: false,
        output: 'htmlAndMathml',
      });
    } catch {
      return whole;
    }
  });
}

function transformHtml(value) {
  if (!value || value.includes('class="katex"') || SKIP_TAGS.test(value)) return value;
  if (!value.includes('$')) return value;
  return value
    .split(/(<[^>]+>)/g)
    .map((part) => part.startsWith('<') ? part : renderMath(part))
    .join('');
}

export default function remarkHtmlMath() {
  return (tree) => {
    const visit = (node) => {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'html' && typeof node.value === 'string') {
        node.value = transformHtml(node.value);
      }
      if (Array.isArray(node.children)) node.children.forEach(visit);
    };
    visit(tree);
  };
}
