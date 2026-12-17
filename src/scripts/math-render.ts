import katex from 'katex';

/**
 * Render a TeX string into an existing element at runtime.
 * The plain TeX is kept in data-tex + aria-label so copies and assistive
 * technology still have a text form when the visual formula is KaTeX.
 */
export function renderMathInto(element: HTMLElement, tex: string, display = false): void {
  element.innerHTML = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: display,
    output: 'htmlAndMathml',
    strict: false,
  });
  element.dataset.tex = tex;
  element.setAttribute('aria-label', tex);
}

export function mathHtml(tex: string, display = false): string {
  return katex.renderToString(tex, {
    throwOnError: false,
    displayMode: display,
    output: 'htmlAndMathml',
    strict: false,
  });
}
