import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  clients: { id: 'choose-client', title: '先挑一个顺手的客户端' },
  routes: { id: 'figma-routes', title: '连接 Figma 的两条路' },
  official: { id: 'official-connections', title: 'ChatGPT 应用与官方远程 MCP' },
  figwright: { id: 'setup-figwright', title: '用 Figwright 连接本地画布' },
  verify: { id: 'test-connection', title: '先在练习文件里测试' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '选择客户端与连接 Figma',
  navTitle: '客户端与 Figma',
  description: '按读写需求选定客户端，并用官方连接或本地 Figwright 打通 Figma 画布读写。',
  section: 'start',
  order: 20,
  eyebrow: 'START · 02',
  sections: Object.values(sections),
} satisfies ArticleMeta;
