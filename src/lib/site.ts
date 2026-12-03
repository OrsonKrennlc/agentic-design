import { articles, type ArticleSection } from './articles';

export const brand = 'Agentic Design Handbook';
export const repository = 'https://github.com/OrsonKrennlc/design-skills-by-jerry';

export const installPrompt = [
  '阅读这个仓库的说明，帮我将 skills/ 下的全部技能安装到当前使用的 Agent 中：',
  repository,
  '请根据当前环境选择正确的安装方式，保留完整技能文件夹和参考资料。',
  '完成后列出已安装的技能和安装位置；需要我完成的步骤，请给出具体操作。',
].join('\n');

export function sitePath(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export type Tutorial = {
  slug: string;
  title: string;
  navTitle?: string;
  description: string;
  path: string;
  href: string;
  eyebrow?: string;
  order: number;
};

export type Topic = {
  id: ArticleSection;
  title: string;
  eyebrow: string;
  path: string;
  heroTitle: string;
  heroEmphasis?: string;
  description: string;
  tutorials: Tutorial[];
};

const toolkitStaticEntries: Omit<Tutorial, 'href'>[] = [
  {
    slug: 'prompt-builder',
    title: '提示词生成器',
    navTitle: '提示词生成器',
    description: '填一次 PRD 与组件库，按规划、制作与审查三阶段生成标准派活指令。',
    path: '/toolkit/prompt-builder/',
    eyebrow: 'TOOL · 01',
    order: 10,
  },
  {
    slug: 'skills',
    title: '技能包清单与下载',
    navTitle: '技能包下载',
    description: '查看并下载全部开源 UX 技能（标准 ZIP 与 Flat ZIP）及校验值。',
    path: '/toolkit/skills/',
    eyebrow: 'TOOL · 02',
    order: 20,
  },
  {
    slug: 'templates',
    title: '标准模板库',
    navTitle: '标准模板库',
    description: '可直接复制的派活指令、验收清单和空白 SKILL.md。',
    path: '/toolkit/templates/',
    eyebrow: 'TOOL · 03',
    order: 30,
  },
  {
    slug: 'examples',
    title: '实战示例包',
    navTitle: '示例包',
    description: '配套「轻量任务管理后台」PRD、Figma 分区约定与 MCP 配置示例。',
    path: '/toolkit/examples/',
    eyebrow: 'TOOL · 04',
    order: 40,
  },
];

const catalog = new Map<string, Tutorial>();

for (const entry of toolkitStaticEntries) {
  catalog.set(entry.slug, { ...entry, href: sitePath(entry.path) });
}

for (const { slug, title, navTitle, description, section, order, path, eyebrow } of articles) {
  catalog.set(`${section}/${slug}`, {
    slug,
    title,
    navTitle,
    description,
    path,
    href: sitePath(path),
    eyebrow,
    order,
  });
  if (!catalog.has(slug)) {
    catalog.set(slug, {
      slug,
      title,
      navTitle,
      description,
      path,
      href: sitePath(path),
      eyebrow,
      order,
    });
  }
}

function itemsFor(section: ArticleSection): Tutorial[] {
  const fromArticles = articles
    .filter((article) => article.section === section)
    .map(({ slug, title, navTitle, description, path, eyebrow, order }) => ({
      slug,
      title,
      navTitle,
      description,
      path,
      href: sitePath(path),
      eyebrow,
      order,
    }));

  const fromStatic = section === 'toolkit'
    ? toolkitStaticEntries.map((entry) => ({ ...entry, href: sitePath(entry.path) }))
    : [];

  return [...fromStatic, ...fromArticles].sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug, 'en'));
}

export function tutorialHref(slugOrKey: string) {
  const entry = catalog.get(slugOrKey);
  if (!entry) throw new Error(`Unknown tutorial or tool route: ${slugOrKey}`);
  return entry.href;
}

export const promptBuilderPath = '/toolkit/prompt-builder/';
export const promptBuilderHref = sitePath(promptBuilderPath);
export const promptGeneratorPath = '/prompt-generator/';
export const promptGeneratorHref = sitePath(promptGeneratorPath);

export const topics: Record<ArticleSection, Topic> = {
  start: {
    id: 'start',
    title: '入门',
    eyebrow: '/// START',
    path: '/start/',
    heroTitle: '十分钟搭好 ',
    heroEmphasis: 'Agent',
    description: '帮零代码基础的 UI/UX 设计师分清概念、选对客户端并装好技能包，先在只读模式下跑通第一遍。',
    tutorials: itemsFor('start'),
  },
  workflows: {
    id: 'workflows',
    title: '实战工作流',
    eyebrow: '/// WORKFLOWS',
    path: '/workflows/',
    heroTitle: '按产研步骤跑通 ',
    heroEmphasis: 'UI/UX',
    description: '从整理 PRD、搭组件原型、写交互说明到查漏补缺，最后把团队规矩写进自己的 Skill。',
    tutorials: itemsFor('workflows'),
  },
  patterns: {
    id: 'patterns',
    title: '设计模式',
    eyebrow: '/// PATTERNS',
    path: '/patterns/',
    heroTitle: '设计 ',
    heroEmphasis: 'Agent',
    description: '产品把对话框和后台任务放进画布旁边时，界面布局、确认卡点和报错怎么处理。',
    tutorials: itemsFor('patterns'),
  },
  toolkit: {
    id: 'toolkit',
    title: '工具箱',
    eyebrow: '/// TOOLKIT',
    path: '/toolkit/',
    heroTitle: '常用工具与 ',
    heroEmphasis: 'Toolkit',
    description: '提示词生成器、开源技能包下载、模板、示例资料与常见故障排查。',
    tutorials: itemsFor('toolkit'),
  },
};

export const navSections = [
  {
    id: 'start',
    title: '入门',
    path: '/start/',
    children: topics.start.tutorials,
  },
  {
    id: 'workflows',
    title: '实战工作流',
    path: '/workflows/',
    children: topics.workflows.tutorials,
  },
  {
    id: 'patterns',
    title: '设计模式',
    path: '/patterns/',
    children: topics.patterns.tutorials,
  },
  {
    id: 'toolkit',
    title: '工具箱',
    path: '/toolkit/',
    children: topics.toolkit.tutorials,
  },
  {
    id: 'about',
    title: '关于',
    path: '/about/',
    children: [
      { title: '关于本站', navTitle: '关于本站', path: '/about/' },
      { title: '更新日志', navTitle: '更新日志', path: '/about/changelog/' },
      { title: '参与贡献', navTitle: '参与贡献', path: '/about/contributing/' },
    ],
  },
];

export const footerColumns = [
  {
    title: '入门',
    links: topics.start.tutorials.map((t) => ({ label: t.navTitle ?? t.title, href: t.path, external: false })),
  },
  {
    title: '实战工作流',
    links: topics.workflows.tutorials.map((t) => ({ label: t.navTitle ?? t.title, href: t.path, external: false })),
  },
  {
    title: '设计模式',
    links: topics.patterns.tutorials.map((t) => ({ label: t.navTitle ?? t.title, href: t.path, external: false })),
  },
  {
    title: '工具箱与开源',
    links: [
      { label: '提示词生成器', href: '/toolkit/prompt-builder/', external: false },
      { label: '技能包下载', href: '/toolkit/skills/', external: false },
      { label: '标准模板库', href: '/toolkit/templates/', external: false },
      { label: '示例包', href: '/toolkit/examples/', external: false },
      { label: '更新日志', href: '/about/changelog/', external: false },
    ],
  },
];

export const skills = [
  {
    name: 'web-prototype-design',
    title: 'Web 原型设计',
    description: '通读 PRD 做全局 UX 规划，按设计系统在 Figma 制作可编辑页面与关键状态。',
  },
  {
    name: 'web-interaction-spec',
    title: 'Web 交互说明',
    description: '根据 PRD 与画板编写 Interaction 说明板，或对抗性审查原型遗漏。',
  },
  {
    name: 'tvos-interaction-spec',
    title: 'TV 端交互说明',
    description: '逐状态补齐 Screen Design / Entry Point / Interaction / Controls 与遥控器焦点。',
  },
];
