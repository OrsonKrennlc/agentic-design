import type { ArticleMeta } from '@/lib/articles';

export const sections = [
  {
    id: 'beyond-chat',
    title: '让对话和画布同时可见',
    paragraphs: [
      '用 Agent 改设计稿时，把画布和对话摆在一起。你可以边看结果边拖动或编辑画布，也能直接指出下一处要改的地方。',
      '桌面端可先试着给画布约七成空间，其余留给对话。把耗时任务放在顶栏或底栏，显示还剩多少工作，也留一个入口看详情。',
    ],
    items: [
      'Agent 改完一个图层后，在画布上高亮变化的位置。对话里仍能补充指令或确认计划。',
    ],
  },
  {
    id: 'selection-context',
    title: '让 Agent 知道你选中了什么',
    paragraphs: [
      '选中「新建任务」里的「保存」按钮时，在侧栏显示节点名称。这样只要说「把它改成描边样式」，Agent 就知道改哪一处。',
      '显示当前选中和已经发送给 Agent 的范围。发出指令后再选中别的按钮，已开始的任务仍应指向原来的对象。',
    ],
  },
  {
    id: 'anti-patterns',
    title: '参数多时，用表单集中填写',
    paragraphs: [
      '如果同一任务要填五六项参数，例如批量生成的模块、状态和语言，可以在对话里放一张表单，或把焦点移到属性面板。用户提交前就能看齐默认值和选项，也更容易改上一项。',
    ],
  },
];

export default {
  title: '空间架构：画布 + 副驾驶 + 后台任务',
  navTitle: '混合态空间架构',
  description: '在工具型产品里划分画布与对话侧栏的视口比例、选中即上下文交互和异步任务位置。',
  section: 'patterns',
  order: 10,
  eyebrow: 'PATTERN · 01',
  sections,
} satisfies ArticleMeta;
