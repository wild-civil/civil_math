export type Expr2 = (x: number, y: number, a: number) => number;

type Token = { type: 'number' | 'identifier' | 'operator' | 'paren' | 'comma'; value: string };

const functions: Record<string, { arity: number; fn: (...args: number[]) => number }> = {
  sin: { arity: 1, fn: Math.sin }, cos: { arity: 1, fn: Math.cos }, tan: { arity: 1, fn: Math.tan },
  asin: { arity: 1, fn: Math.asin }, acos: { arity: 1, fn: Math.acos }, atan: { arity: 1, fn: Math.atan },
  sinh: { arity: 1, fn: Math.sinh }, cosh: { arity: 1, fn: Math.cosh }, tanh: { arity: 1, fn: Math.tanh },
  exp: { arity: 1, fn: Math.exp }, ln: { arity: 1, fn: Math.log }, log: { arity: 1, fn: Math.log10 },
  sqrt: { arity: 1, fn: Math.sqrt }, abs: { arity: 1, fn: Math.abs },
  floor: { arity: 1, fn: Math.floor }, ceil: { arity: 1, fn: Math.ceil },
  round: { arity: 1, fn: Math.round }, sign: { arity: 1, fn: Math.sign },
  min: { arity: 2, fn: Math.min }, max: { arity: 2, fn: Math.max },
  pow: { arity: 2, fn: Math.pow }, atan2: { arity: 2, fn: Math.atan2 },
};

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < source.length) {
    const ch = source[i];
    if (/\s/.test(ch)) { i += 1; continue; }
    if (/[0-9.]/.test(ch)) {
      let value = '';
      while (i < source.length && /[0-9.]/.test(source[i])) { value += source[i]; i += 1; }
      if ((source[i] === 'e' || source[i] === 'E') && /[+-]?[0-9]/.test(source.slice(i + 1))) {
        value += source[i]; i += 1;
        if (source[i] === '+' || source[i] === '-') { value += source[i]; i += 1; }
        while (i < source.length && /[0-9]/.test(source[i])) { value += source[i]; i += 1; }
      }
      tokens.push({ type: 'number', value });
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let value = '';
      while (i < source.length && /[A-Za-z0-9_]/.test(source[i])) { value += source[i]; i += 1; }
      tokens.push({ type: 'identifier', value: value.toLowerCase() });
      continue;
    }
    if ('+-*/^'.includes(ch)) { tokens.push({ type: 'operator', value: ch }); i += 1; continue; }
    if (ch === '(' || ch === ')') { tokens.push({ type: 'paren', value: ch }); i += 1; continue; }
    if (ch === ',') { tokens.push({ type: 'comma', value: ch }); i += 1; continue; }
    throw new Error(`无法识别字符：${ch}`);
  }

  const out: Token[] = [];
  const isValue = (token?: Token) => !!token && (token.type === 'number' || token.type === 'identifier' || (token.type === 'paren' && token.value === ')'));
  const isFunctionCall = (index: number) =>
    tokens[index]?.type === 'identifier' && !!functions[tokens[index].value] && tokens[index + 1]?.value === '(';
  for (let index = 0; index < tokens.length; index += 1) {
    out.push(tokens[index]);
    if (isValue(tokens[index]) && !isFunctionCall(index)) {
      const next = tokens[index + 1];
      if (next && (next.type === 'number' || next.type === 'identifier' || (next.type === 'paren' && next.value === '('))) {
        out.push({ type: 'operator', value: '*' });
      }
    }
  }
  return out;
}

export function parseExpression(source: string): Expr2 {
  const tokens = tokenize(source);
  let pos = 0;
  const peek = () => tokens[pos];
  const eat = (value: string) => {
    if (peek()?.value === value) { pos += 1; return true; }
    return false;
  };

  const expression = (): Expr2 => {
    let left = term();
    while (peek()?.value === '+' || peek()?.value === '-') {
      const op = tokens[pos++].value;
      const right = term();
      const previous = left;
      left = op === '+'
        ? (x, y, a) => previous(x, y, a) + right(x, y, a)
        : (x, y, a) => previous(x, y, a) - right(x, y, a);
    }
    return left;
  };

  const term = (): Expr2 => {
    let left = unary();
    while (peek()?.value === '*' || peek()?.value === '/') {
      const op = tokens[pos++].value;
      const right = unary();
      const previous = left;
      left = op === '*'
        ? (x, y, a) => previous(x, y, a) * right(x, y, a)
        : (x, y, a) => previous(x, y, a) / right(x, y, a);
    }
    return left;
  };

  const unary = (): Expr2 => {
    if (eat('+')) return unary();
    if (eat('-')) { const inner = unary(); return (x, y, a) => -inner(x, y, a); }
    return power();
  };

  const power = (): Expr2 => {
    const base = primary();
    if (eat('^')) { const exponent = unary(); return (x, y, a) => Math.pow(base(x, y, a), exponent(x, y, a)); }
    return base;
  };

  const primary = (): Expr2 => {
    const token = tokens[pos++];
    if (!token) throw new Error('表达式不完整');
    if (token.type === 'number') {
      const value = Number(token.value);
      if (!Number.isFinite(value)) throw new Error(`无效数字：${token.value}`);
      return () => value;
    }
    if (token.type === 'paren' && token.value === '(') {
      const inner = expression();
      if (!eat(')')) throw new Error('缺少右括号');
      return inner;
    }
    if (token.type === 'identifier') {
      const name = token.value;
      if (peek()?.value === '(' && functions[name]) {
        pos += 1;
        const args: Expr2[] = [expression()];
        while (eat(',')) args.push(expression());
        if (!eat(')')) throw new Error(`${name} 缺少右括号`);
        const descriptor = functions[name];
        if (args.length !== descriptor.arity) throw new Error(`${name} 需要 ${descriptor.arity} 个参数`);
        return (x, y, a) => descriptor.fn(...args.map((arg) => arg(x, y, a)));
      }
      if (name === 'x') return (x) => x;
      if (name === 'y') return (_x, y) => y;
      if (name === 'a') return (_x, _y, a) => a;
      if (name === 'pi') return () => Math.PI;
      if (name === 'e') return () => Math.E;
      throw new Error(`未知标识符：${name}`);
    }
    throw new Error(`意外的符号：${token.value}`);
  };

  const result = expression();
  if (pos !== tokens.length) throw new Error(`表达式末尾无法解析：${tokens[pos].value}`);
  return result;
}
