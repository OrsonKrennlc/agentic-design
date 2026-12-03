import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  capabilities: { id: 'what-agent-can-do', title: '普通聊天和 Agent 差在哪里' },
  concepts: { id: 'core-concepts', title: '四个词搞懂它怎么干活' },
  permissions: { id: 'readonly-vs-writable', title: '只读模式和可写模式怎么选' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: 'Agent 心智模型',
  navTitle: '心智模型',
  description: '分清普通对话与 Agent 的差别，搞懂 Prompt、Skill、MCP、Context 的分工以及只读/可写边界。',
  section: 'start',
  order: 10,
  eyebrow: 'START · 01',
  sections: Object.values(sections),
} satisfies ArticleMeta;
