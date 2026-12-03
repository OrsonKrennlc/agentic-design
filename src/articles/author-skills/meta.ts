import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  when: { id: 'when-to-write-skill', title: '哪些规则值得写成 Skill' },
  structure: { id: 'skill-anatomy', title: '创建目录和 SKILL.md' },
  example: { id: 'skill-example', title: '示例：检查后台弹窗' },
  test: { id: 'install-and-test', title: '用新对话测试 Skill' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '进阶：编写团队专属 Skill',
  navTitle: '编写团队 Skill',
  description: '把团队反复用到的交互约定写成 SKILL.md，用实际案例检查它能否正确执行。',
  section: 'workflows',
  order: 60,
  eyebrow: 'WORKFLOW · 06',
  sections: Object.values(sections),
} satisfies ArticleMeta;
