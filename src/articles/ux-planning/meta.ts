import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  textFirst: { id: 'text-first-rule', title: '先确认文字规划，再动手画图' },
  outputs: { id: 'planning-outputs', title: '规划里要写什么' },
  example: { id: 'sample-output', title: '任务管理后台的规划示例' },
  brief: { id: 'stage-one-brief', title: '复制指令并检查规划' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '阶段一：需求拆解与全局 UX 规划',
  navTitle: '全局 UX 规划',
  description: '读完整份 PRD，确认要画哪些页面、状态和跳转，以及哪些组件能复用。',
  section: 'workflows',
  order: 20,
  eyebrow: 'WORKFLOW · 02',
  sections: Object.values(sections),
} satisfies ArticleMeta;
