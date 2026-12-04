import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  clients: { id: 'choose-client', title: '客户端怎么选' },
  models: { id: 'choose-model', title: '前沿模型怎么选' },
  routes: { id: 'figma-routes', title: '连接 Figma 的两条路' },
  official: { id: 'official-connections', title: 'ChatGPT 应用与官方远程 MCP' },
  figwright: { id: 'setup-figwright', title: '用 Figwright 连接本地画布' },
  verify: { id: 'test-connection', title: '先在练习文件里测试' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '选择客户端与连接 Figma',
  navTitle: '客户端与 Figma',
  description: '对照客户端的费用、网络和 Figma 连接方式，再按任务挑一个合适的模型。',
  section: 'start',
  order: 20,
  eyebrow: 'START · 02',
  sections: Object.values(sections),
} satisfies ArticleMeta;
