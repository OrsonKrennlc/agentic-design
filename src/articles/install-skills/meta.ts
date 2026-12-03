import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  automatic: { id: 'automatic-install', title: '让 Agent 自动安装', aliases: ['1-首选方式让-agent-自动安装'] },
  packages: { id: 'installation-options', title: '手动安装速查', aliases: ['2-手动安装速查与安装包说明'] },
  platforms: { id: 'platform-steps', title: '分平台安装步骤', aliases: ['3-分平台安装步骤'] },
  maintenance: { id: 'check-and-update', title: '检查、更新和卸载', aliases: ['4-安装后检查更新与卸载'] },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '安装与更新技能包',
  navTitle: '安装技能包',
  description: '把三个开源设计技能装进你的 Agent：支持自动安装，也可按客户端选择标准 ZIP 或 Flat ZIP。',
  section: 'start',
  order: 30,
  eyebrow: 'START · 03',
  sections: Object.values(sections),
} satisfies ArticleMeta;
