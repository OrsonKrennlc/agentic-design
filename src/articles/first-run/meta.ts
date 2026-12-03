import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  elements: { id: 'four-elements', title: '派活前想清楚四件事' },
  brief: { id: 'copyable-brief', title: '直接复制这段需求开跑' },
  expected: { id: 'expected-output', title: '跑通后你会看到什么结果' },
  iterate: { id: 'local-fix', title: '发现漏项后，发一句局部修正' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '10 分钟首跑演练',
  navTitle: '首次试跑',
  description: '不用连 Figma，用现成的「新建任务」需求片段先跑一遍只读文字方案，亲手体验派活和局部修改。',
  section: 'start',
  order: 40,
  eyebrow: 'START · 04',
  sections: Object.values(sections),
} satisfies ArticleMeta;
