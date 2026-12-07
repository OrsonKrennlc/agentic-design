export interface GuideRedirectConfig {
  destination: string;
  sections?: Record<string, string[]>;
  keepFragment?: boolean;
}

export const contributionRedirect = {
  destination: '/about/#contribute-articles',
  sections: {
    '/about/#test-a-skill': ['每个-skill-独立打包', '分享版的边界', '生成与验证', 'web-工作流版本', '发一个新版本'],
    '/about/#writing-template': ['维护文档网站', '维护当前线上文档网站', '开发新版教程站', '新增教程'],
  },
} satisfies GuideRedirectConfig;

export const guideRedirects = {
  agent_intro: {
    destination: '/intro/models-and-agents/',
    sections: {
      '/intro/models-and-agents/#agent': ['1-agent-能做什么'],
      '/intro/agent-concepts/': ['2-四个常见概念'],
      '/setup/choose-agent/': ['3-选工具和连-figma', '选哪类客户端'],
      '/setup/connect-figma/': ['figma-连接的两种模式'],
      '/practice/prepare-materials/': ['4-怎么把任务交给-agent', '准备三样材料'],
      '/practice/prepare-materials/#references-and-workspace': ['划清参考区和作业区', '画布防误改'],
      '/setup/try-out/#task': ['用日常语言派活'],
      '/setup/configure-agent/#permissions': ['5-安全和常见限制', '保密和账号边界'],
      '/tips/#workflow': ['它可能把猜的内容说得很确定', '对话太长会忘掉前面的规矩'],
      '/practice/spec-and-review/#check-output': ['拿到交付后的检查项'],
      '/setup/try-out/': ['6-检查结果和首次试用', '第一次试用从小任务开始'],
    },
  },
  platforms: {
    destination: '/practice/install-skills/',
    sections: {
      '/practice/install-skills/#automatic-install': ['1-首选方式让-agent-自动安装'],
      '/practice/install-skills/#installation-options': ['2-手动安装速查与安装包说明'],
      '/practice/install-skills/#platform-overview': ['各平台安装方式速览'],
      '/practice/install-skills/#zip-formats': ['两种压缩包怎么选'],
      '/practice/install-skills/#platform-steps': ['3-分平台安装步骤'],
      '/practice/install-skills/#chatgpt-codex': ['chatgpt', '桌面端的本地-codex-环境'],
      '/practice/install-skills/#chatgpt-web': ['chatgpt-常规对话桌面客户端--网页端'],
      '/practice/install-skills/#claude-web': ['claude', 'claude-网页端--desktop'],
      '/practice/install-skills/#claude-code': ['claude-code'],
      '/practice/install-skills/#antigravity': ['antigravity'],
      '/practice/install-skills/#workbuddy': ['workbuddy'],
      '/practice/install-skills/#trae': ['trae'],
      '/practice/install-skills/#check-and-update': ['4-安装后检查更新与卸载', '一键检查安装结果', '更新与卸载'],
    },
  },
  figma: {
    destination: '/setup/connect-figma/',
    sections: {
      '/setup/connect-figma/': ['1-两种连接路线对比', '2-方案一figma-官方连接'],
      '/setup/connect-figma/#chatgpt': ['chatgpt--codex-官方连接'],
      '/setup/connect-figma/#mcp': ['claude-官方连接', '配套官方工具技能'],
      '/setup/connect-figma/#figwright': ['3-方案二figwright推荐社区方案', '方案二figwright推荐社区方案', '第一步准备运行环境', '第二步在-ai-客户端添加-figwright-mcp', '第三步在-figma-桌面端安装并开启插件', '可选安装-figwright-配套技能'],
      '/setup/connect-figma/#test-connection': ['第四步测试连通性', '4-常见问题与排查'],
    },
  },
  chatgpt_figma: {
    destination: '/setup/connect-figma/#chatgpt',
    sections: {
      '/setup/connect-figma/#chatgpt': ['1-下载并安装-chatgpt-桌面客户端', '2-安装原生-figma-插件', '3-登录并授权-figma-账号', '4-在对话中使用及能力边界', '能力边界提醒重要'],
    },
  },
  workbuddy_figwright: {
    destination: '/setup/connect-figma/#workbuddy',
    sections: {
      '/setup/connect-figma/#workbuddy': ['1-下载并安装-workbuddy-客户端', '2-用-workbuddy-自动安装并配置-figwright', '如果你想手动在界面里添加-mcp', '3-在-workbuddy-中信任并启用-mcp'],
      '/setup/connect-figma/#figwright': ['4-在-figma-桌面端安装第三方插件并开启'],
      '/setup/connect-figma/#test-connection': ['5-验证连通并开始设计', '常见卡点速查'],
    },
  },
  usage: {
    destination: '/toolkit/prompt-builder/',
    sections: {
      '/toolkit/prompt-builder/': ['web-prompt-generators', 'pg-materials-title'],
      '/toolkit/prompt-builder/#pg-stage-one': ['pg-stage-one', 'pg-stage-one-title'],
      '/toolkit/prompt-builder/#pg-stage-two': ['pg-stage-two', 'pg-stage-two-title'],
      '/toolkit/prompt-builder/#pg-stage-three': ['pg-stage-three', 'pg-stage-three-title'],
      '/practice/install-skills/#tv-interaction-spec': ['section', '电视交互说明'],
      '/practice/prototype/': ['web-', 'web-原型设计'],
      '/practice/spec-and-review/#write-spec': ['web--1', 'web-交互说明'],
      '/practice/spec-and-review/#review': ['section-1', '原型审查'],
    },
  },
} satisfies Record<string, GuideRedirectConfig>;

const install = '/practice/install-skills/';
const setup = '/setup/connect-figma/';
const materials = '/practice/prepare-materials/';
const plan = '/practice/plan/';
const prototype = '/practice/prototype/';
const spec = '/practice/spec-and-review/';
const about = '/about/';
const tips = '/tips/';

function sameAnchors(path: string, anchors: string[]) {
  return Object.fromEntries(anchors.map((anchor) => [`${path}#${anchor}`, [anchor]]));
}

export const pageRedirects: Record<string, GuideRedirectConfig> = {
  '/start/': { destination: '/setup/' },
  '/start/mental-model/': {
    destination: '/intro/models-and-agents/',
    sections: {
      '/intro/models-and-agents/#agent': ['what-agent-can-do'],
      '/intro/agent-concepts/': ['core-concepts'],
    },
  },
  '/start/setup-client/': {
    destination: '/setup/choose-agent/',
    sections: {
      '/setup/choose-agent/': ['choose-client'],
      '/intro/models/': ['choose-model'],
      [setup]: ['figma-routes'],
      [`${setup}#mcp`]: ['official-connections', 'connect-official-mcp'],
      [`${setup}#chatgpt`]: ['connect-chatgpt'],
      [`${setup}#figwright`]: ['setup-figwright'],
      [`${setup}#workbuddy`]: ['connect-workbuddy'],
      [`${setup}#test-connection`]: ['test-connection'],
    },
  },
  '/start/install-skills/': {
    destination: install,
    sections: {
      ...sameAnchors(install, [
        'platform-overview', 'zip-formats', 'chatgpt-codex', 'chatgpt-web',
        'claude-web', 'claude-code', 'antigravity', 'workbuddy', 'trae',
      ]),
      [`${install}#automatic-install`]: ['automatic-install', '1-首选方式让-agent-自动安装'],
      [`${install}#installation-options`]: ['installation-options', '2-手动安装速查与安装包说明'],
      [`${install}#platform-steps`]: ['platform-steps', '3-分平台安装步骤'],
      [`${install}#check-and-update`]: ['check-and-update', '4-安装后检查更新与卸载'],
    },
  },
  '/start/first-run/': {
    destination: '/setup/try-out/',
    sections: {
      '/setup/try-out/#task': ['four-elements', 'copyable-brief'],
      '/setup/try-out/#verify': ['expected-output', 'local-fix'],
    },
  },
  '/workflows/': { destination: '/practice/' },
  '/workflows/prepare-assets/': {
    destination: materials,
    sections: {
      [`${materials}#requirements`]: ['gather-inputs'],
      [`${materials}#references-and-workspace`]: ['readonly-vs-writable', 'figma-readiness'],
      [`${materials}#check-materials`]: ['copy-and-sanitize'],
    },
  },
  '/workflows/ux-planning/': {
    destination: plan,
    sections: {
      [`${plan}#check-output`]: ['text-first-rule', 'planning-outputs', 'sample-output'],
      [`${plan}#prompt`]: ['stage-one-brief'],
    },
  },
  '/workflows/prototype/': {
    destination: prototype,
    sections: {
      [`${prototype}#build`]: ['module-by-module'],
      [`${prototype}#components`]: ['component-rules'],
      [`${prototype}#canvas`]: ['canvas-conventions'],
      [`${prototype}#prompt`]: ['stage-two-brief'],
    },
  },
  '/workflows/interaction-spec/': {
    destination: `${spec}#write-spec`,
    sections: {
      [`${spec}#write-spec`]: ['spec-structure', 'control-granularity', 'canvas-and-tv'],
      [`${spec}#prompt`]: ['stage-three-brief'],
    },
  },
  '/workflows/review/': {
    destination: `${spec}#review`,
    sections: {
      [`${spec}#review`]: ['fresh-context-review', 'review-and-fix-briefs'],
      [`${spec}#check-output`]: ['issue-triage', 'verify-against-ui'],
    },
  },
  '/workflows/author-skills/': {
    destination: `${about}#write-a-skill`,
    sections: {
      [`${about}#write-a-skill`]: ['when-to-write-skill', 'skill-anatomy'],
      [`${about}#skill-template`]: ['skill-example'],
      [`${about}#test-a-skill`]: ['install-and-test'],
    },
  },
  '/toolkit/': { destination: '/practice/#resources' },
  '/toolkit/skills/': { destination: `${install}#downloads` },
  '/toolkit/templates/': {
    destination: '/practice/#resources',
    sections: { [`${install}#tv-interaction-spec`]: ['tv-spec'] },
  },
  '/toolkit/examples/': { destination: `${materials}#example-prd` },
  '/toolkit/troubleshooting/': {
    destination: `${tips}#faq`,
    sections: {
      '/intro/models-and-agents/#agent': ['when-not-to-use'],
      [`${tips}#workflow`]: ['common-failures'],
      '/setup/configure-agent/#permissions': ['privacy-redlines'],
    },
  },
  '/faq/': {
    destination: `${tips}#faq`,
    sections: sameAnchors(tips, ['getting-started', 'figma', 'workflow']),
  },
  '/tips/number-canvases/': {
    destination: `${tips}#number-canvases`,
    sections: sameAnchors(tips, ['用四位编号拆开流程和状态', '命名对齐之后怎么用']),
  },
  '/tips/copy-selection-link/': {
    destination: `${tips}#copy-selection-link`,
    sections: sameAnchors(tips, ['三步复制到正确的链接', '最容易选错的三种情况']),
  },
  '/tips/use-sketches/': {
    destination: `${tips}#use-sketches`,
    sections: sameAnchors(tips, ['草图里只需要画清哪三件事', '传草图时别忘了补一句话']),
  },
  '/tips/faq/': {
    destination: `${tips}#faq`,
    sections: sameAnchors(tips, [
      'getting-started', 'figma', 'workflow', 'common-failures',
      '还没接通-figma可以先开始试跑吗', '标准-zip-和-flat-zip-到底该下载哪一个',
      '为什么生成器复制的提示词发过去后-agent-说-skill-版本不对',
      'agent-能读取画板为什么一到写回-figma-就失败或没反应',
      '找不到组件库里合适的控件可以让-agent-先画个矩形凑数吗',
      'agent-不小心写错了画板或改到别的页怎么办', '提示词生成器里为什么复制按钮一直点不了灰色',
      '为什么聊到后面agent-开始把没写进-prd-的内容编得很确定',
      'prd-和原型画得不一样交互说明该以哪个为准',
    ]),
  },
  '/about/contributing/': {
    destination: `${about}#contribute-articles`,
    sections: {
      [`${about}#test-a-skill`]: ['skill-maintenance'],
      [`${about}#writing-template`]: ['website-release'],
    },
  },
  '/about/contribute-articles/': {
    destination: `${about}#contribute-articles`,
    sections: {
      ...sameAnchors(about, ['writing-template', 'website-release', '正文配图与引用要求', 'markdown-文章模板']),
      [`${about}#article-pull-request`]: ['pull-request'],
    },
  },
  '/about/contribute-skills/': {
    destination: `${about}#contribute-skills`,
    sections: {
      ...sameAnchors(about, [
        'write-a-skill', 'when-to-write-skill', 'skill-anatomy', 'skill-template', 'skill-example', 'test-a-skill',
        'install-and-test', 'skill-maintenance', '可直接填写的-skillmd-模板', '1-运行仓库打包与脱敏检查',
        '2-在实际客户端里做一次干净试跑',
      ]),
      [`${about}#skill-directory`]: ['最小技能目录结构'],
      [`${about}#skill-pull-request`]: ['pull-request'],
    },
  },
  '/about/feedback/': {
    destination: `${about}#feedback`,
    sections: sameAnchors(about, ['where-to-report', 'repro-checklist', 'issue-template']),
  },
};
