import type { ArticleMeta } from '@/lib/articles';

export const sections = [
  {
    id: 'progressive-disclosure',
    title: '显示当前在做什么',
    paragraphs: [
      '运行时用一行文字显示当前动作，例如 `正在读取 task-manager.md…`。已知总量时，可以显示「已检查 2 / 5 张画板」。等待外部工具返回时，告诉用户正在等什么。',
      '完成后把工具记录收进可展开的摘要，先展示结果。需要排查时，用户可以回看读取或写入了哪些文件。',
    ],
  },
  {
    id: 'trust-calibration',
    title: '让结论能查到出处',
    paragraphs: [
      '看到「缺少负责人提示」时，用户应能打开 PRD 第 5.2 节，再跳到对应的 Figma 状态。把来源放在结论旁边，方便当场核对。',
    ],
    items: [
      '设计建议和待核实的推断用看得懂的文字标记。建议旁可以提供「采纳」或「忽略」，待核实项则写清缺什么证据。',
    ],
  },
  {
    id: 'failure-recovery',
    title: '失败后保留能用的结果',
    paragraphs: [
      '如果已经写好说明草稿，后来才发现 Figma 无法写入，把草稿留在对话里。提示用户当前连接只有读取权限，并提供「复制草稿」或「重新授权」。',
      '如果写入超时且结果不明，先检查画布上是否已有内容。确认上一次没有写入，再开放「重试写入」，避免创建重复画板。',
    ],
  },
];

export default {
  title: '过程反馈与信任校准',
  navTitle: '反馈与兜底',
  description: '折叠展示工具执行进度，明确标出原文依据与推断项，并在出错时保住已有结果。',
  section: 'patterns',
  order: 30,
  eyebrow: 'PATTERN · 03',
  sections,
} satisfies ArticleMeta;
