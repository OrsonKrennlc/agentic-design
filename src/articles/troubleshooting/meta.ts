import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  roi: { id: 'when-not-to-use', title: '哪些活交给 Agent，哪些活自己画' },
  failures: { id: 'common-failures', title: '常见翻车情况怎么救' },
  privacy: { id: 'privacy-redlines', title: '保密与账号安全底线' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '避坑与翻车急救',
  navTitle: '避坑急救',
  description: '划清哪些活别交给 Agent，快速处理上下文忘规矩、文字裁切、误改画布和脱敏问题。',
  section: 'toolkit',
  order: 50,
  eyebrow: 'TOOL · 05',
  sections: Object.values(sections),
} satisfies ArticleMeta;
