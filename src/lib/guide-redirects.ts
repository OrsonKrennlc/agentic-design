import { promptBuilderPath } from './site';

const setup = '/start/setup-client/';
const install = '/start/install-skills/';
const mentalModel = '/start/mental-model/';
const prepare = '/workflows/prepare-assets/';
const troubleshooting = '/toolkit/troubleshooting/';
const templates = '/toolkit/templates/';
const contribute = '/about/contributing/';

export const contributionRedirect = {
  destination: contribute,
  sections: {
    [`${contribute}#skill-maintenance`]: ['每个-skill-独立打包', '分享版的边界', '生成与验证', 'web-工作流版本', '发一个新版本'],
    [`${contribute}#website-release`]: ['维护文档网站', '维护当前线上文档网站', '开发新版教程站', '新增教程'],
  },
};

export const guideRedirects = {
  agent_intro: {
    destination: mentalModel,
    sections: {
      [`${mentalModel}#what-agent-can-do`]: ['1-agent-能做什么'],
      [`${mentalModel}#core-concepts`]: ['2-四个常见概念'],
      [`${setup}#choose-client`]: ['3-选工具和连-figma', '选哪类客户端'],
      [`${setup}#figma-routes`]: ['figma-连接的两种模式'],
      [prepare]: ['4-怎么把任务交给-agent', '准备三样材料'],
      [`${prepare}#readonly-vs-writable`]: ['划清参考区和作业区', '画布防误改'],
      ['/start/first-run/#copyable-brief']: ['用日常语言派活'],
      [`${troubleshooting}#privacy-redlines`]: ['5-安全和常见限制', '保密和账号边界'],
      [`${troubleshooting}#common-failures`]: ['它可能把猜的内容说得很确定', '对话太长会忘掉前面的规矩'],
      ['/workflows/review/#verify-against-ui']: ['拿到交付后的检查项'],
      ['/start/first-run/']: ['6-检查结果和首次试用', '第一次试用从小任务开始'],
    },
  },
  platforms: {
    destination: install,
    sections: {
      [`${install}#automatic-install`]: ['1-首选方式让-agent-自动安装'],
      [`${install}#installation-options`]: ['2-手动安装速查与安装包说明'],
      [`${install}#platform-overview`]: ['各平台安装方式速览'],
      [`${install}#zip-formats`]: ['两种压缩包怎么选'],
      [`${install}#platform-steps`]: ['3-分平台安装步骤'],
      [`${install}#chatgpt-codex`]: ['chatgpt', '桌面端的本地-codex-环境'],
      [`${install}#chatgpt-web`]: ['chatgpt-常规对话桌面客户端--网页端'],
      [`${install}#claude-web`]: ['claude', 'claude-网页端--desktop'],
      [`${install}#claude-code`]: ['claude-code'],
      [`${install}#antigravity`]: ['antigravity'],
      [`${install}#workbuddy`]: ['workbuddy'],
      [`${install}#trae`]: ['trae'],
      [`${install}#check-and-update`]: ['4-安装后检查更新与卸载', '一键检查安装结果', '更新与卸载'],
    },
  },
  figma: {
    destination: setup,
    sections: {
      [`${setup}#figma-routes`]: ['1-两种连接路线对比', '2-方案一figma-官方连接'],
      [`${setup}#connect-chatgpt`]: ['chatgpt--codex-官方连接'],
      [`${setup}#connect-official-mcp`]: ['claude-官方连接', '配套官方工具技能'],
      [`${setup}#setup-figwright`]: ['3-方案二figwright推荐社区方案', '方案二figwright推荐社区方案', '第一步准备运行环境', '第二步在-ai-客户端添加-figwright-mcp', '第三步在-figma-桌面端安装并开启插件', '可选安装-figwright-配套技能'],
      [`${setup}#test-connection`]: ['第四步测试连通性', '4-常见问题与排查'],
    },
  },
  chatgpt_figma: {
    destination: `${setup}#connect-chatgpt`,
    sections: {
      [`${setup}#connect-chatgpt`]: ['1-下载并安装-chatgpt-桌面客户端', '2-安装原生-figma-插件', '3-登录并授权-figma-账号', '4-在对话中使用及能力边界', '能力边界提醒重要'],
    },
  },
  workbuddy_figwright: {
    destination: `${setup}#connect-workbuddy`,
    sections: {
      [`${setup}#connect-workbuddy`]: ['1-下载并安装-workbuddy-客户端', '2-用-workbuddy-自动安装并配置-figwright', '如果你想手动在界面里添加-mcp', '3-在-workbuddy-中信任并启用-mcp'],
      [`${setup}#setup-figwright`]: ['4-在-figma-桌面端安装第三方插件并开启'],
      [`${setup}#test-connection`]: ['5-验证连通并开始设计', '常见卡点速查'],
    },
  },
  usage: {
    destination: promptBuilderPath,
    sections: {
      [promptBuilderPath]: ['web-prompt-generators', 'pg-materials-title'],
      [`${promptBuilderPath}#pg-stage-one`]: ['pg-stage-one', 'pg-stage-one-title'],
      [`${promptBuilderPath}#pg-stage-two`]: ['pg-stage-two', 'pg-stage-two-title'],
      [`${promptBuilderPath}#pg-stage-three`]: ['pg-stage-three', 'pg-stage-three-title'],
      [`${templates}#tv-spec`]: ['section', '电视交互说明'],
      ['/workflows/prototype/']: ['web-', 'web-原型设计'],
      ['/workflows/interaction-spec/']: ['web--1', 'web-交互说明'],
      ['/workflows/review/']: ['section-1', '原型审查'],
    },
  },
};
