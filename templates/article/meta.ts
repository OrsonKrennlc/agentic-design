import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  context: { id: 'context', title: '适用时机与准备材料' },
  boundaries: { id: 'boundaries', title: '参考区与作业区划分' },
  brief: { id: 'brief', title: '指令模板与执行' },
  checklist: { id: 'checklist', title: '验收与交付标准' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '页面标题',
  navTitle: '短标题',
  description: '一句话说明 UI/UX 设计师读完后能交付什么产物。',
  section: 'workflows', // 'start' | 'workflows' | 'patterns' | 'toolkit'
  order: 50,
  eyebrow: '/// WORKFLOW',
  draft: true,
  sections: Object.values(sections),
} satisfies ArticleMeta;
