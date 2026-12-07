# 第一阶段 · 新稿与站点迁移清单

本清单落实 [SITEMAP.md](SITEMAP.md) 的 51 个节点。目前有 20 个内容页，其中 1 个首页、5 个栏目页、14 个子页面。使用技巧与常见问题、关于采用页内章节。表内路径省略部署前缀 `/agentic-design`。除特别说明的工具与下载入口，所有页面正文和案例按新目录编写。栏目页提供对应章节的入口。

## 新稿及访问路径

### 首页与简介

| 新稿或章节 | 路径 | 读者要完成的事 |
| --- | --- | --- |
| The handbook | `/` | 找到入门、搭环境、实战和查问题的入口 |
| 简介 | `/intro/` | 按需要了解基本概念、查模型或查 Agent |
| 大模型和 Agent | `/intro/models-and-agents/` | 分清模型、运行框架和 Agent 在同一次任务中的职责 |
| 大语言模型（LLM） | `/intro/models-and-agents/#llm` | 判断一个模型能处理的输入和可生成的输出 |
| 运行框架（Harness） | `/intro/models-and-agents/#harness` | 找到管理工具、上下文和权限的那一层 |
| Agent | `/intro/models-and-agents/#agent` | 看懂 Agent 如何根据工具结果决定下一步 |
| 图形界面、终端界面与命令行（GUI、TUI、CLI） | `/intro/models-and-agents/#interfaces` | 知道在哪输入指令、查看进度和确认操作 |
| Agent 中的基本概念 | `/intro/agent-concepts/` | 看懂一次设计任务用到的 Agent 能力 |
| Agent 如何使用大语言模型 | `/intro/agent-concepts/#model-loop` | 顺着实例找出工具调用和结果回传的位置 |
| 提示词 | `/intro/agent-concepts/#prompt` | 写清任务、材料和交付 |
| 上下文 | `/intro/agent-concepts/#context` | 检查当前对话能读取哪些资料 |
| skill | `/intro/agent-concepts/#skills` | 判断哪些设计规范适合写成可复用的 skill |
| 模型上下文协议（MCP） | `/intro/agent-concepts/#mcp` | 判断哪些外部工具需要通过 MCP 接入 |
| 插件 | `/intro/agent-concepts/#plugins` | 判断当前客户端需要开启什么功能 |
| 专家团 | `/intro/agent-concepts/#experts` | 按研究、设计和审查分配子任务 |
| 大模型列表 | `/intro/models/` | 按文本、图片和工具能力筛模型，查可用客户端 |
| Agent 列表 | `/intro/agents/` | 按平台、界面和连接能力筛客户端 |

### 安装与配置

| 新稿或章节 | 路径 | 读者要完成的事 |
| --- | --- | --- |
| 安装与配置 | `/setup/` | 从选客户端走到一次可核对的试运行 |
| 选择 Agent | `/setup/choose-agent/` | 按预算和连接需求选定一个客户端 |
| 付费方案 | `/setup/choose-agent/#paid` | 核对付费能力、计费方式和额度 |
| 免费方案 | `/setup/choose-agent/#free` | 找到可以完成试运行的免费入口 |
| 配置 Agent 应用 | `/setup/configure-agent/` | 设置客户端访问文件和执行操作的范围 |
| 工作区 | `/setup/configure-agent/#workspace` | 选对项目目录并放入任务材料 |
| 权限 | `/setup/configure-agent/#permissions` | 设置读写范围，识别需要确认的操作 |
| 沙箱 | `/setup/configure-agent/#sandbox` | 判断拦截发生在文件、网络还是命令权限 |
| 连接 Figma | `/setup/connect-figma/` | 按客户端选择连接方式并核对读写能力 |
| 插件 | `/setup/connect-figma/#plugin` | 用插件连接测试画布 |
| MCP | `/setup/connect-figma/#mcp` | 配置 MCP 并定位指定节点 |
| 试运行 | `/setup/try-out/` | 让 Agent 读取目标画板并核对它复述的结构 |

### 实战

| 新稿或章节 | 路径 | 读者要完成的事 |
| --- | --- | --- |
| 实战 | `/practice/` | 从准备材料开始，依次完成三阶段任务 |
| 明确实战目标 | `/practice/goals/` | 对齐规划、原型、说明和审查记录的交付范围 |
| 安装 skill | `/practice/install-skills/` | 安装案例所需 skill 并确认 Agent 加载成功 |
| 准备产品需求文档与参考资料 | `/practice/prepare-materials/` | 收齐需求、组件库、参考稿和作业区链接 |
| 第一阶段：全局规划 | `/practice/plan/` | 用现有生成器得到规划提示词并确认页面、流程和状态 |
| 第二阶段：制作原型 | `/practice/prototype/` | 把确认过的规划变成可编辑、可核对的原型 |
| 第三阶段：说明与审查 | `/practice/spec-and-review/` | 用需求核对原型，写说明并整理审查问题 |

### 使用技巧与常见问题

| 新稿或章节 | 路径 | 读者要完成的事 |
| --- | --- | --- |
| 使用技巧与常见问题 | `/tips/` | 查一个操作技巧，或去常见问题定位卡点 |
| 用序号给画板命名 | `/tips/#number-canvases` | 用同一套序号标记同一流程的画板 |
| 复制所选内容的链接 | `/tips/#copy-selection-link` | 将具体画板或分区的链接交给 Agent |
| 用草图表达想法 | `/tips/#use-sketches` | 用草图表达布局、跳转和状态 |
| 常见问题 | `/tips/#faq` | 按安装、连接和实战问题找到下一步 |

### 关于

| 新稿或章节 | 路径 | 读者要完成的事 |
| --- | --- | --- |
| 关于 | `/about/` | 找到项目介绍、贡献和反馈入口 |
| 关于本站 | `/about/#about-site` | 判断手册是否适合手头任务，找到开源仓库 |
| 贡献文章 | `/about/#contribute-articles` | 编写并提交一篇文章 |
| 在 GitHub 仓库提交变更请求 | `/about/#article-pull-request` | 提交文章的拉取请求并列明改动页面 |
| 写作规范与模板 | `/about/#writing-template` | 用模板准备大纲、配图和引用 |
| 贡献设计 skill | `/about/#contribute-skills` | 编写并提交一个设计 skill |
| 编写自己的 skill | `/about/#write-a-skill` | 写清 skill 的适用范围、执行步骤和交付 |
| skill 模板 | `/about/#skill-template` | 从最小目录和 `SKILL.md` 开始编写 |
| 在 GitHub 仓库提交变更请求 | `/about/#skill-pull-request` | 提交 skill 文件和试跑结果 |
| 反馈 | `/about/#feedback` | 附上页面、环境和复现步骤提交问题 |

## 旧页面下线清单

依据提交 `be56799` 的本地静态构建。旧文章目录整体替换，包括 `meta.ts`、`index.astro` 和旧配图。旧页面改为下表指定的跳转，或由全新页面接管原网址。跳转页只输出跳转信息，旧正文从发布产物移除。

| 当前路径 | 当前源码 | 切换方式 |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | 原址换新首页 |
| `/start/` | `src/pages/start/index.astro` | 转 `/setup/` |
| `/start/mental-model/` | `src/articles/mental-model/` | 转 `/intro/models-and-agents/` |
| `/start/setup-client/` | `src/articles/setup-client/` | 转 `/setup/choose-agent/` |
| `/start/install-skills/` | `src/articles/install-skills/` | 转 `/practice/install-skills/` |
| `/start/first-run/` | `src/articles/first-run/` | 转 `/setup/try-out/` |
| `/workflows/` | `src/pages/workflows/index.astro` | 转 `/practice/` |
| `/workflows/prepare-assets/` | `src/articles/prepare-assets/` | 转 `/practice/prepare-materials/` |
| `/workflows/ux-planning/` | `src/articles/ux-planning/` | 转 `/practice/plan/` |
| `/workflows/prototype/` | `src/articles/prototype/` | 转 `/practice/prototype/` |
| `/workflows/interaction-spec/` | `src/articles/interaction-spec/` | 转 `/practice/spec-and-review/#write-spec` |
| `/workflows/review/` | `src/articles/review/` | 转 `/practice/spec-and-review/#review` |
| `/workflows/author-skills/` | `src/articles/author-skills/` | 转 `/about/#write-a-skill` |
| `/toolkit/` | `src/pages/toolkit/index.astro` | 转 `/practice/#resources`，实战资料区提供生成器、skill 和模板入口 |
| `/toolkit/prompt-builder/` | `src/pages/toolkit/prompt-builder/index.astro` | 原址提供现有生成器 |
| `/toolkit/skills/` | `src/pages/toolkit/skills/index.astro` | 转 `/practice/install-skills/#downloads` |
| `/toolkit/templates/` | `src/pages/toolkit/templates/index.astro` | 转 `/practice/#resources`，其中链接实战材料和 skill 模板。TV 模板锚点单独处理 |
| `/toolkit/examples/` | `src/pages/toolkit/examples/index.astro` | 转 `/practice/prepare-materials/#example-prd` |
| `/toolkit/troubleshooting/` | `src/articles/troubleshooting/` | 转 `/tips/#faq` |
| `/faq/` | `src/pages/faq/index.astro`、`src/lib/faq.ts` | 转 `/tips/#faq`，原 FAQ 数据随正文替换 |
| `/about/` | `src/pages/about/index.astro` | 原址换新栏目页 |
| `/about/changelog/` | `src/pages/about/changelog/index.astro` | 下线并返回 404，同时移除站内入口 |
| `/about/contributing/` | `src/pages/about/contributing/index.astro` | 转 `/about/#contribute-articles` |
| `/404.html` | `src/pages/404.astro` | 原址接管，更新 404 的返回入口 |
| `/docs/*.html`（6 个） | `src/pages/docs/[name].astro`、`src/lib/guide-redirects.ts` | 直接跳转新址，见下表 |
| `/CONTRIBUTING.html` | `src/pages/CONTRIBUTING.astro`、`src/lib/guide-redirects.ts` | 转 `/about/#contribute-articles` |
| `/prompt-generator/` | `src/pages/prompt-generator/index.astro` | 继续转 `/toolkit/prompt-builder/`，并传递锚点 |

刊登在站内的 4 张旧教程配图位于 `src/articles/{prepare-assets,prototype,interaction-spec,review}/images/`，随各自旧文章下线。发布后的 ZIP、校验值、版本清单和可下载的历史 PRD、MCP 配置仍走 `/dist/`、`/examples/prd/` 和 `/examples/mcp/`。新案例若与早期版本不兼容，使用新文件名。仓库根目录的 `CONTRIBUTING.md` 仍用于维护项目，供新贡献页引用。

## 合并页面后的兼容入口

| 旧子页 | 新落点 |
| --- | --- |
| `/tips/number-canvases/` | `/tips/#number-canvases` |
| `/tips/copy-selection-link/` | `/tips/#copy-selection-link` |
| `/tips/use-sketches/` | `/tips/#use-sketches` |
| `/tips/faq/` | `/tips/#faq` |
| `/about/contribute-articles/` | `/about/#contribute-articles` |
| `/about/contribute-skills/` | `/about/#contribute-skills` |
| `/about/feedback/` | `/about/#feedback` |

旧子页的章节书签继续定位到合并页内的相应章节。

## 旧书签兼容

现有构建有 8 个兼容入口，其中 7 个显式登记了共 84 个锚点。下表是每个入口的无锚点去向。有锚点时，沿用当前 `guide-redirects.ts` 已登记的旧片段名称，再按下一张表将其当前目的地换成最终新址。实现时把最终地址直接写入跳转配置，浏览器只需跳一次。

| 入口 | 默认去向 | 按片段处理 |
| --- | --- | --- |
| `/docs/agent_intro.html` | `/intro/models-and-agents/` | 分流到概念、选型、Figma、材料、试运行与常见问题 |
| `/docs/platforms.html` | `/practice/install-skills/` | 自动、手动、分平台、ZIP 及更新片段走新安装指南的对应章节 |
| `/docs/figma.html` | `/setup/connect-figma/` | 区分插件、MCP、客户端专项与连通测试 |
| `/docs/chatgpt_figma.html` | `/setup/connect-figma/#chatgpt` | 已登记的步骤均进入 ChatGPT 小节 |
| `/docs/workbuddy_figwright.html` | `/setup/connect-figma/#workbuddy` | 配置、安装插件和测试分别指向相关小节 |
| `/docs/usage.html` | `/toolkit/prompt-builder/` | 生成器锚点保持原值，教程与 TV 模板片段按下表转到新稿 |
| `/CONTRIBUTING.html` | `/about/#contribute-articles` | skill 维护片段转贡献 skill，文章和网站维护片段转写作模板 |
| `/prompt-generator/` | `/toolkit/prompt-builder/` | 原样携带片段 |

### 章节锚点与兼容落点

右栏包含为旧书签或工具入口安排的页内小节，随相应新稿交付。表中左侧的路径适用于列出的全部片段，多个右侧地址按左侧片段顺序对应。只有片段的地址沿用同单元格中的页面路径。普通的 `#article-title`、`#section-title`、`#section-directory` 及未登记片段使用页面默认去向。原址换新的首页和关于页保留表中列出的别名。

| 当前地址或片段 | 最终新址 |
| --- | --- |
| `/#home-title`、`#pathways-title` | 新首页的同名锚点，分别指向标题与栏目入口 |
| `/#workflows-title`、`#skills`、`#downloads-heading` | 新首页的同名别名，分别指向实战和 skill 下载入口 |
| `/about/#about-title` | `/about/#about-site`，原锚点作为别名 |
| `/start/mental-model/#what-agent-can-do`、`#core-concepts` | `/intro/models-and-agents/#agent`，`/intro/agent-concepts/` |
| `/start/setup-client/#choose-client`、`#choose-model` | `/setup/choose-agent/`，`/intro/models/` |
| `/start/setup-client/#figma-routes`、`#official-connections` | `/setup/connect-figma/`，`/setup/connect-figma/#mcp` |
| `/start/setup-client/#connect-chatgpt`、`#connect-official-mcp` | `/setup/connect-figma/#chatgpt`，`/setup/connect-figma/#mcp` |
| `/start/setup-client/#setup-figwright`、`#connect-workbuddy`、`#test-connection` | `/setup/connect-figma/#figwright`，`/setup/connect-figma/#workbuddy`，`/setup/connect-figma/#test-connection` |
| `/start/install-skills/#automatic-install`、`#installation-options`、`#platform-overview`、`#zip-formats`、`#platform-steps`、`#check-and-update` | 转 `/practice/install-skills/` 上的同名锚点，4 个旧标题别名沿用到对应步骤 |
| `/start/install-skills/#chatgpt-codex`、`#chatgpt-web`、`#claude-web`、`#claude-code`、`#antigravity`、`#workbuddy`、`#trae` | 转 `/practice/install-skills/` 上的同名平台锚点 |
| `/start/first-run/#four-elements`、`#copyable-brief` | `/setup/try-out/#task` |
| `/start/first-run/#expected-output`、`#local-fix` | `/setup/try-out/#verify` |
| `/workflows/prepare-assets/#gather-inputs`、`#readonly-vs-writable`、`#figma-readiness`、`#copy-and-sanitize` | `/practice/prepare-materials/#requirements`、`#references-and-workspace`、`#references-and-workspace`、`#check-materials` |
| `/workflows/ux-planning/#text-first-rule`、`#planning-outputs`、`#sample-output` | `/practice/plan/#check-output` |
| `/workflows/ux-planning/#stage-one-brief` | `/practice/plan/#prompt` |
| `/workflows/prototype/#module-by-module`、`#component-rules`、`#canvas-conventions`、`#stage-two-brief` | `/practice/prototype/#build`、`#components`、`#canvas`、`#prompt` |
| `/workflows/interaction-spec/#spec-structure`、`#control-granularity`、`#canvas-and-tv` | `/practice/spec-and-review/#write-spec` |
| `/workflows/interaction-spec/#stage-three-brief` | `/practice/spec-and-review/#prompt` |
| `/workflows/review/#fresh-context-review`、`#review-and-fix-briefs` | `/practice/spec-and-review/#review` |
| `/workflows/review/#issue-triage`、`#verify-against-ui` | `/practice/spec-and-review/#check-output` |
| `/workflows/author-skills/#when-to-write-skill`、`#skill-anatomy` | `/about/#write-a-skill` |
| `/workflows/author-skills/#skill-example`、`#install-and-test` | `/about/#skill-template`，`/about/#test-a-skill` |
| `/toolkit/skills/#skills`、`#downloads-heading` | `/practice/install-skills/#downloads` |
| `/toolkit/templates/#tv-spec` | `/practice/install-skills/#tv-interaction-spec`，新小节链接现有 TV skill 包 |
| `/toolkit/troubleshooting/#when-not-to-use`、`#common-failures`、`#privacy-redlines` | `/intro/models-and-agents/#agent`，`/tips/#workflow`，`/setup/configure-agent/#permissions` |
| `/faq/#getting-started`、`#figma`、`#workflow` | 转 `/tips/` 上的同名锚点 |
| `/about/contributing/#skill-maintenance`、`#website-release` | `/about/#test-a-skill`，`/about/#writing-template`，后者附仓库维护与发布指引 |

现有生成器的 `/toolkit/prompt-builder/` 和 `#pg-stage-one`、`#pg-stage-two`、`#pg-stage-three` 保留。新实战三章分别链接这三个锚点。生成器现有的「返回工具箱」、示例 PRD、三阶段教程和独立审查入口都由旧路径兼容承接。阶段五验证上述所有锚点，包含中文片段编码和无脚本时的默认跳转。

## 首屏脚本体积基线

2026-12-07，以 `be56799` 的站点源码在 Node.js 24.21.0、Astro 7.4.14 下执行 `npm run build -- --outDir <临时目录>`。从生成的 HTML 读取可执行内联脚本、脚本引用、`modulepreload`，以及 `client:load` 的组件和渲染器，递归统计其静态模块依赖。相同资源按页面去重。外链文件分别用 gzip level 9 压缩后求和，内联脚本报 UTF-8 原始字节数。可见时加载的组件另列增量。数据来自构建产物，实际网络传输和触发时机在阶段五的浏览器回归中检查。

| 基线路径 | 外链文件数 | 外链原始字节 | 外链 gzip 字节 | 内联字节 | 可见时额外 gzip 字节 |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 4 | 406,225 | 130,684 | 8,380 | 0 |
| `/start/`、`/workflows/`、`/toolkit/`、`/faq/`、`/about/`（各页） | 0 | 0 | 0 | 3,328 | 0 |
| `/start/mental-model/` | 0 | 0 | 0 | 3,328 | 0 |
| `/workflows/prototype/` | 0 | 0 | 0 | 8,622 | 130,158 |
| `/toolkit/prompt-builder/` | 1 | 7,901 | 3,874 | 4,286 | 0 |

阶段五按相同口径对照新版首页、五个栏目页、`/intro/models-and-agents/`、`/practice/prototype/` 与生成器。首页当前的外链开销来自安装指令复制组件及其 React 依赖，原型教程中的复制组件在可见时加载，最多额外请求 4 个 JavaScript 文件（405,106 原始字节）。纯阅读页面以 0 个首屏外链脚本为基线。

## 第五阶段 · 本地验收

2026-12-07，以相同的 Node.js、Astro 版本和统计口径比较新版构建。以下脚本体积的单位均为字节。

| 新版路径 | 外链文件数 | 外链原始字节 | 外链 gzip 字节 | 内联字节 | 可见时额外 gzip 字节 |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 0 | 0 | 0 | 3,328 | 0 |
| `/intro/`、`/setup/`、`/practice/`、`/tips/`、`/about/`（各页） | 0 | 0 | 0 | 3,328 | 0 |
| `/intro/models-and-agents/` | 0 | 0 | 0 | 3,328 | 0 |
| `/practice/prototype/` | 0 | 0 | 0 | 3,328 | 0 |
| `/toolkit/prompt-builder/` | 1 | 7,901 | 3,874 | 4,286 | 0 |

新版首页移除安装指令复制组件，首屏减少 130,684 字节 gzip 外链脚本和 5,052 字节内联脚本。原型教程由 Markdown 静态输出示例，减少 5,294 字节内联脚本和 130,158 字节延迟加载脚本。提示词生成器的脚本体积与基线一致。

- `npm run check` 和 `npm run build` 通过。核对了 27 个内容页、51 个目录节点和 176 条跳转目的地。实测已下线页面返回 404，案例 PRD 和 6 个 skill ZIP 可下载。
- 在内置浏览器中验证三阶段提示词生成、复制和教程双向跳转。抽查编码后的中文旧书签，测试 320 px 手机菜单及表格横向滚动，以及 960 px、1440 px 桌面导航和键盘操作。
- Playwright 全套 Chromium／WebKit 回归仍待 GitHub Actions 运行。本机沙箱下两个测试浏览器在启动时退出。
