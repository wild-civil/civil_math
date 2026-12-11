function textOf(node) {
  if (!node) return '';
  if (node.type === 'text' || node.type === 'inlineCode' || node.type === 'math' || node.type === 'inlineMath') {
    return node.value || '';
  }
  if (Array.isArray(node.children)) return node.children.map(textOf).join('');
  return '';
}

const DIRECTIVE_META = {
  note: { kind: 'note', color: 'amber', icon: '!', label: '备注' },
  definition: { kind: 'definition', color: 'sky', icon: 'D', label: '定义' },
  info: { kind: 'info', color: 'sky', icon: 'i', label: '信息' },
  tip: { kind: 'tip', color: 'mint', icon: '✓', label: '提示' },
  success: { kind: 'success', color: 'mint', icon: '✓', label: '结论' },
  warning: { kind: 'warning', color: 'rose', icon: '!', label: '注意' },
  danger: { kind: 'danger', color: 'rose', icon: '!', label: '危险' },
  failure: { kind: 'failure', color: 'rose', icon: '×', label: '反例' },
  question: { kind: 'question', color: 'violet', icon: 'Q', label: '问题' },
  example: { kind: 'example', color: 'violet', icon: 'Q', label: '例' },
  abstract: { kind: 'abstract', color: 'ink', icon: 'i', label: '摘要' },
  quote: { kind: 'quote', color: 'ink', icon: 'i', label: '引文' },
  bug: { kind: 'bug', color: 'amber', icon: '?', label: '待修正' },
  details: { kind: 'tip', color: 'mint', icon: '✓', label: '详细信息' },
  fold: { kind: 'tip', color: 'mint', icon: '✓', label: '提示' },
};

function parseLabel(raw) {
  let label = (raw || '').trim();
  if (!label) return null;

  let collapsible = false;
  if (/^折叠/.test(label)) {
    collapsible = true;
    label = label.replace(/^折叠/, '').trim();
  }

  let meta;
  if (/^定义批注/.test(label)) meta = { kind: 'note', color: 'amber', icon: '!' };
  else if (/^引子批注|^过渡|^摘要|^点睛/.test(label)) meta = { kind: 'quote', color: 'ink', icon: 'i' };
  else if (/^定义/.test(label)) meta = { kind: 'definition', color: 'sky', icon: 'D' };
  else if (/^信息|^说明|^注/.test(label)) meta = { kind: 'info', color: 'sky', icon: 'i' };
  else if (/^成功|^结论|^总原则|^读法提示|^关键提醒|^关键|^提示/.test(label)) meta = { kind: 'tip', color: 'mint', icon: '✓' };
  else if (/^注意|^警告|^误区|^危险|^别踩|^失败|^反例/.test(label)) meta = { kind: 'warning', color: 'rose', icon: '!' };
  else if (/^待修正|^错误|^bug/.test(label)) meta = { kind: 'bug', color: 'amber', icon: '?' };
  else if (/^例|^自问|^追问|^问题/.test(label)) meta = { kind: 'example', color: 'violet', icon: 'Q' };
  else meta = { kind: 'note', color: 'ink', icon: 'i' };

  return { ...meta, collapsible, displayLabel: label };
}

function makeTitleNode(labelNode, meta) {
  const label = meta.displayLabel || (labelNode ? textOf(labelNode) : '') || meta.label || '';
  const labelChildren = meta.labelAst && Array.isArray(meta.labelAst.children)
    ? meta.labelAst.children
    : [{ type: 'text', value: label }];
  return {
    type: 'paragraph',
    data: {
      hName: meta.collapsible ? 'summary' : 'div',
      hProperties: {
        className: ['admonition-title'],
        'data-kind': meta.kind,
        'data-icon': meta.icon,
      },
    },
    children: [
      { type: 'strong', children: [{ type: 'text', value: meta.icon }] },
      { type: 'text', value: ' ' },
      ...labelChildren,
    ],
  };
}

function makeAdmonition(labelNode, meta, body, original) {
  const previous = (original && original.data) || {};
  const previousProps = previous.hProperties || {};
  const className = ['admonition', meta.kind, meta.color];
  if (meta.collapsible) className.push('admonition-collapsible');
  return {
    type: 'blockquote',
    data: {
      ...previous,
      hName: meta.collapsible ? 'details' : 'div',
      hProperties: {
        ...previousProps,
        className,
        'data-kind': meta.kind,
        ...(meta.open ? { open: true } : {}),
      },
    },
    children: [makeTitleNode(labelNode, meta), ...body],
  };
}

function labelledParagraph(node) {
  if (!node || node.type !== 'paragraph') return null;
  const first = node.children && node.children[0];
  if (!first || first.type !== 'strong') return null;
  const label = textOf(first).trim();
  const meta = parseLabel(label);
  return meta ? { first, meta } : null;
}

function bodyFromParagraph(paragraph) {
  const rest = paragraph.children.slice(1);
  if (rest[0] && rest[0].type === 'text') {
    rest[0] = { ...rest[0], value: rest[0].value.replace(/^[\s\u3000]+/, '') };
  }
  return rest.length ? [{ ...paragraph, children: rest }] : [];
}

function hasAttr(attributes, name) {
  return Object.prototype.hasOwnProperty.call(attributes || {}, name);
}

function transformDirective(node) {
  const name = (node.name || 'note').toLowerCase();
  const attrs = node.attributes || {};
  const base = DIRECTIVE_META[name] || DIRECTIVE_META.note;
  const collapsible = name === 'details' || name === 'fold' || hasAttr(attrs, 'fold') || hasAttr(attrs, 'collapsed');
  const open = hasAttr(attrs, 'open');
  const meta = { ...base, collapsible, open };

  const children = [...(node.children || [])];
  if (children[0] && children[0].data && children[0].data.directiveLabel) {
    const labelNode = children.shift();
    const label = textOf(labelNode).trim();
    if (label) meta.displayLabel = label;
    meta.labelAst = labelNode;
  }

  return makeAdmonition(null, meta, transformChildren(children), node);
}

function transformChildren(nodes) {
  if (!Array.isArray(nodes)) return nodes;
  const out = [];
  for (const child of nodes) {
    const transformed = transformNode(child);
    if (Array.isArray(transformed)) out.push(...transformed);
    else out.push(transformed);
  }
  return out;
}

function transformBlockquote(node) {
  const children = node.children || [];
  const groups = [];
  let current = null;

  for (const child of children) {
    const labelled = labelledParagraph(child);
    if (labelled) {
      current = {
        labelNode: labelled.first,
        meta: labelled.meta,
        body: bodyFromParagraph(child).map(transformNode).flat(),
      };
      groups.push(current);
    } else if (current) {
      const transformed = transformNode(child);
      current.body.push(...(Array.isArray(transformed) ? transformed : [transformed]));
    } else {
      groups.push({ labelNode: null, meta: null, body: [transformNode(child)].flat() });
    }
  }

  return groups.map((group) => {
    if (!group.meta) return { ...node, children: group.body };
    return makeAdmonition(group.labelNode, group.meta, group.body, node);
  });
}

function transformNode(node) {
  if (!node || typeof node !== 'object') return node;
  if (node.type === 'containerDirective') return transformDirective(node);
  if (node.type === 'blockquote') return transformBlockquote(node);
  if (Array.isArray(node.children)) node.children = transformChildren(node.children);
  return node;
}

export default function remarkAdmonitions() {
  return (tree) => {
    transformNode(tree);
  };
}
