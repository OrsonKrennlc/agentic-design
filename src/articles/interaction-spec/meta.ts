import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  structure: { id: 'spec-structure', title: '写清怎么进入、操作后发生什么' },
  granularity: { id: 'control-granularity', title: '按 PRD 写到可以验收' },
  canvas: { id: 'canvas-and-tv', title: '说明板规格与 TV 端写法' },
  brief: { id: 'stage-three-brief', title: '复制指令并核对说明' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '阶段三：交互说明编写与状态补全',
  navTitle: '交互说明',
  description: '对照原型和 PRD 写清每个状态的入口、操作和反馈，记录确实需要确认的规则。',
  section: 'workflows',
  order: 40,
  eyebrow: 'WORKFLOW · 04',
  sections: Object.values(sections),
} satisfies ArticleMeta;
