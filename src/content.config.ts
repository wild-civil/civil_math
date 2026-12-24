import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { BRANCH_NAMES } from './data/branches';

const knowledge = defineCollection({
  loader: glob({ base: './src/content/knowledge', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    stages: z.array(z.enum(['小学', '初中', '高中', '本科', '硕士'])).min(1),
    branches: z.array(z.enum(BRANCH_NAMES)).min(1),
    level: z.enum(['入门', '基础', '进阶', '专业']).default('入门'),
    studyTime: z.string().optional(),
    prerequisites: z.array(z.string()).default([]),
    next: z.array(z.string()).default([]),
    references: z.array(z.object({ title: z.string(), url: z.string().url(), note: z.string().optional() })).default([]),
    recommendedReading: z.array(z.object({ title: z.string(), url: z.string().url(), note: z.string() })).default([]),
    previousArticle: z.string().optional(),
    nextArticle: z.string().optional(),
    order: z.number().default(100),
    status: z.enum(['outline', 'draft', 'ready', 'checked']).default('draft'),
  }),
});

export const collections = { knowledge };
