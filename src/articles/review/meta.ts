import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  fresh: { id: 'fresh-context-review', title: '另开一个对话做独立审查' },
  triage: { id: 'issue-triage', title: '先把证据写清楚' },
  verify: { id: 'verify-against-ui', title: '五步核对交付物，再决定局部修正' },
  briefs: { id: 'review-and-fix-briefs', title: '对抗性审查与局部修正指令' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '阶段四：对抗性原型审查与验收',
  navTitle: '对抗审查与验收',
  description: '新开独立对话拿 PRD 逐条核对原型，区分已证实缺陷与待确认项，再发出只改局部的修正指令。',
  section: 'workflows',
  order: 50,
  eyebrow: 'WORKFLOW · 05',
  sections: Object.values(sections),
} satisfies ArticleMeta;
