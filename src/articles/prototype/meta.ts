import type { ArticleHeading, ArticleMeta } from '@/lib/articles';

export const sections = {
  rhythm: { id: 'module-by-module', title: '先做任务管理模块' },
  components: { id: 'component-rules', title: '先试插组件，再制作各个状态' },
  canvas: { id: 'canvas-conventions', title: '画布排布和 Interaction 说明板留位' },
  brief: { id: 'stage-two-brief', title: '复制指令并检查原型' },
} satisfies Record<string, ArticleHeading>;

export default {
  title: '阶段二：基于组件库的原型拼装',
  navTitle: '原型拼装',
  description: '按模块逐个调用 Design System 组件在 Figma 中搭建可编辑原型，补齐关键状态并预留说明板位置。',
  section: 'workflows',
  order: 30,
  eyebrow: 'WORKFLOW · 03',
  sections: Object.values(sections),
} satisfies ArticleMeta;
