function textOf(node) {
  if (!node) return '';
  if (node.type === 'text' || node.type === 'inlineCode' || node.type === 'math' || node.type === 'inlineMath') {
    return node.value || '';
  }
  if (Array.isArray(node.children)) return node.children.map(textOf).join('');
  return '';
}

function parseLabel(raw) {
  const label = (raw || '').trim();
  if (!label) return null;
  if (/^定义批注/.test(label)) return { kind: 'note', color: 'amber', icon: '!' };
  if (/^引子批注|^过渡/.test(label)) return { kind: 'quote', color: 'ink', icon: 'i' };
  if (/^定义/.test(label)) return { kind: 'definition', color: 'sky', icon: 'D' };
  if (/^总原则|^读法提示|^关键提醒|^关键|^提示/.test(label)) return { kind: 'tip', color: 'mint', icon: '✓' };
  if (/^注意|^警告|^误区|^危险|^别踩/.test(label)) return { kind: 'warning', color: 'rose', icon: '!' };
  if (/^例|^自问|^追问|^问题/.test(label)) return { kind: 'example', color: 'violet', icon: 'Q' };
  return { kind: 'note', color: 'ink', icon: 'i' };
}

function makeTitleNode(labelNode, meta) {
  return {
    type: 'paragraph',
    data: {
      hName: 'div',
      hProperties: {
        className: ['admonition-title'],
        'data-kind': meta.kind,
        'data-icon': meta.icon,
      },
    },
    children: [
      { type: 'strong', children: [{ type: 'text', value: meta.icon }] },
      { type: 'text', value: ' ' },
      ...(labelNode.children || [{ type: 'text', value: textOf(labelNode) }]),
    ],
  };
}

function makeAdmonition(labelNode, meta, body, original) {
  const previous = (original && original.data) || {};
  const previousProps = previous.hProperties || {};
  return {
    type: 'blockquote',
    data: {
      ...previous,
      hName: 'div',
      hProperties: {
        ...previousProps,
        className: ['admonition', meta.kind, meta.color],
        'data-kind': meta.kind,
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
  if (node.type === 'blockquote') return transformBlockquote(node);
  if (Array.isArray(node.children)) node.children = transformChildren(node.children);
  return node;
}

export default function remarkAdmonitions() {
  return (tree) => {
    transformNode(tree);
  };
}
