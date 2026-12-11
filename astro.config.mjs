import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import rehypeKatex from 'rehype-katex';
import remarkAdmonitions from './plugins/remark-admonitions.mjs';
import remarkHtmlMath from './plugins/remark-html-math.mjs';

export default defineConfig({
  site: 'https://math.hanvon.top',
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath, remarkDirective, remarkAdmonitions, remarkHtmlMath], rehypePlugins: [rehypeKatex] }),
  },
});
