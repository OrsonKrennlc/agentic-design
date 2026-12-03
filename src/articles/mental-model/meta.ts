import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  capabilities: { id: 'what-agent-can-do', title: '普通聊天和 Agent 差在哪里' },
  concepts: { id: 'core-concepts', title: '四个词搞懂它怎么干活' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '大模型与Agent',
  description: '分清普通对话与 Agent 的差别，了解 Prompt、Skill、MCP 和 Context 各自的作用。',
  section: 'start',
  order: 10,
  eyebrow: 'START · 01',
  sections: Object.values(sections),
} satisfies ArticleMeta;
