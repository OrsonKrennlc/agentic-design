import type { ArticleMeta } from '@/lib/articles';

export const sections = [
  {
    id: 'plan-before-act',
    title: '什么时候直接做，什么时候先确认',
    paragraphs: [
      '先看操作会影响谁，以及做错以后能不能撤回。读文档和生成草稿可以直接做，结果出来后允许编辑或重试。',
      '批量改画板前，先展示要改的文件、画板数量和修改内容。用户确认后再写入。若任务范围在执行中扩大，再展示本次新增的影响。',
    ],
  },
  {
    id: 'destructive-gates',
    title: '让确认框写出实际影响',
    paragraphs: [
      '删除正式资产、对外发消息或写入生产环境时，确认框要说明具体对象和范围。写明授权只对本次生效，或允许在什么条件下继续使用。',
      '把动作写进按钮上。比如用「批准本次」确认这批写入，用「删除 3 项」确认不可撤回的删除。',
    ],
  },
  {
    id: 'interrupt-and-rollback',
    title: '停止后能继续，也能撤回',
    paragraphs: [
      '批量任务运行时，让用户随时点「停止」。停下后说明哪些已经完成，哪些还没动。如果请求已发出，还要显示它是否仍可能写入。',
    ],
    items: [
      '保留已完成的结果，允许用户修改参数后只重跑有问题的步骤。',
      '批量写入前存一个可恢复的版本。恢复时显示将撤回的修改，避免把用户随后手动做的改动一起覆盖。',
    ],
  },
];

export default {
  title: '可控性：意图澄清、高危确认与回滚',
  navTitle: '确认、停止与回滚',
  description: '在写入前说清影响范围，让用户能停止任务、重跑一步或恢复版本。',
  section: 'patterns',
  order: 20,
  eyebrow: 'PATTERN · 02',
  sections,
} satisfies ArticleMeta;
