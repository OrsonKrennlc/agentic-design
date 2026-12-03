export const faqPath = '/faq/';
export const faqTitle = '常见 FAQ';

export const faqSections = [
  {
    id: 'getting-started',
    title: '入门与安装',
    items: [
      {
        question: '还没连接 Figma，可以先试吗？',
        answer: '可以。用示例 PRD 跑一遍文字规划或交互说明草稿。要读取或修改具体画板时，再配置 Figma 连接。',
        link: { label: '试做第一个任务', path: '/start/first-run/' },
      },
      {
        question: '标准 ZIP 和 Flat ZIP 该下哪个？',
        answer: '默认选标准 ZIP。客户端支持直接上传时用原包，手动安装时解压并保留整个技能文件夹。如果导入器要求 ZIP 根目录里直接有 SKILL.md，就用 Flat ZIP。',
        link: { label: '查看两种安装包的区别', path: '/start/install-skills/#zip-formats' },
      },
      {
        question: '为什么提示词说我装的 Skill 版本不对？',
        answer: '打开 Agent 实际加载的 SKILL.md，对照提示词里的工作流版本。更新版本不符的技能，然后开一个新对话，确认 Agent 加载的是新版，再重新生成提示词。',
        link: { label: '查看技能更新步骤', path: '/start/install-skills/#check-and-update' },
      },
    ],
  },
  {
    id: 'figma',
    title: 'Figma 与组件库',
    items: [
      {
        question: 'Agent 能读 Figma，为什么写不进去？',
        answer: '先看当前连接是否提供写入工具，再确认账号能编辑目标文件。如果只能读取，就先交付可复制的说明草稿。',
        link: { label: '测试 Figma 连接', path: '/start/setup-client/#test-connection' },
      },
      {
        question: '找不到合适的库组件，可以先画一个吗？',
        answer: '先暂停受影响的位置，列出缺少的组件，等设计师确认是换用现有组件还是补建。其他部分可以继续。',
        link: { label: '查看原型中的组件复用规则', path: '/workflows/prototype/#component-rules' },
      },
      {
        question: 'Agent 写错画板了，怎么处理？',
        answer: '先停止任务，核对受影响的文件和节点。需要恢复时，用 Figma 的版本历史查看改动范围，再决定恢复哪一版，避免覆盖同事的新改动。',
        link: { label: '查看画板写入故障怎么处理', path: '/toolkit/troubleshooting/#common-failures' },
      },
    ],
  },
  {
    id: 'workflow',
    title: '提示词与验收',
    items: [
      {
        question: '提示词生成了，为什么复制按钮还是灰的？',
        answer: '按按钮旁的提示补齐当前阶段的必填项。规划要有 PRD 和组件库链接，制作还要填模块和作业区，写说明和审查则要提供当前原型链接。',
        link: { label: '打开提示词生成器', path: '/toolkit/prompt-builder/' },
      },
      {
        question: 'PRD 和原型画得不一样，说明以哪个为准？',
        answer: '记下两边的依据和受影响的状态，把分歧交给设计师或产品负责人确认。审查报告应附上 PRD 条目、Figma 节点和触发步骤。',
        link: { label: '查看如何记录审查证据', path: '/workflows/review/#issue-triage' },
      },
    ],
  },
];
