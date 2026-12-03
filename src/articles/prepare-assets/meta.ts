import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  prd: { id: 'gather-inputs', title: '把零散需求整理成好读的 PRD' },
  boundaries: { id: 'readonly-vs-writable', title: '划清只读参考区与可写作业区' },
  figma: { id: 'figma-readiness', title: '检查 Figma 组件和节点链接' },
  sanitize: { id: 'copy-and-sanitize', title: '发送材料前核对五项' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '喂料规范：整理 PRD 与 Figma 文件',
  navTitle: '喂料规范',
  description: '把零散文档整理成结构化 PRD，检查 Figma 组件与节点链接，并把只读参考区和可写作业区分开。',
  section: 'workflows',
  order: 10,
  eyebrow: 'WORKFLOW · 01',
  sections: Object.values(sections),
} satisfies ArticleMeta;

export const figure = {
  alt: '工作区划分示意图，包含左右两个区域：左侧为只读参考区，内有 PRD、组件库和定稿样例；右侧为可写作业区，内有空白 Section、页面副本和 Interaction 画板，中间以箭头从左向右指向。',
  caption: '将参考材料与可写区域左右分开，只把右侧空白 Section 与副本交给 Agent 操作。',
};
