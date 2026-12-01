import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkAdmonitions from './plugins/remark-admonitions.mjs';

export default defineConfig({
  site: 'https://math.hanvon.top',
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath, remarkAdmonitions], rehypePlugins: [rehypeKatex] }),
  },
});
