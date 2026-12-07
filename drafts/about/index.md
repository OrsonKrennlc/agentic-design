---
title: "关于"
path: "/about/"
section: "about"
order: 10
description: "了解「Agentic Design」的读者定位、覆盖的设计任务、开源仓库入口，以及文章、skill 贡献和问题反馈渠道。"
anchors:
  - id: "about-site"
    title: "关于本站"
    aliases:
      - "about-title"
  - id: "contribute-articles"
    title: "贡献文章"
  - id: "contribute-skills"
    title: "贡献设计 skill"
  - id: "feedback"
    title: "反馈"
---

# 关于

## 关于本站 {#about-site}

<a id="about-title"></a>

作者 [@orsonkrennlc](https://github.com/orsonkrennlc)。

「Agentic Design」面向**会用 Figma、刚开始把 Agent 接入日常工作流的产品设计师与交互设计师**。手册不假定读者有编程背景，所有概念都尽量落到具体的页面规划、组件复用、Figma 画板操作和交付核对上。

### 本站覆盖哪些设计任务

- **环境搭建与工具选型**：分清模型、运行框架、Skill 和 MCP 的分工，选定适合自己网络、预算与 Figma 席位的客户端并跑通只读试运行。
- **Web 端与后台原型设计**：从 PRD 全局规划开始，分模块在指定作业区搭出可编辑的页面与状态画面，保持设计系统组件与文字样式的真实引用。
- **交互说明与对抗性审查**：对照 PRD 独立检查原型遗漏和冲突，将规则写入紧贴画板右侧的纯黑 `Interaction` 说明板，并在 `Review Notes` 中留存证据。
- **电视端交互说明扩展**：通过单独维护的 `tvos-interaction-spec` skill，支持遥控器焦点与六键 `Controls` 文档编写。

### 开源仓库与协议

全站文档源码、配套设计 skill（`skills/`）、MCP 配置示例（`examples/mcp/`）与打包校验脚本均托管在 GitHub 开源仓库：

- **仓库主页**：[github.com/OrsonKrennlc/agentic-design](https://github.com/OrsonKrennlc/agentic-design)
- **开源许可**：skill 指令与配套工具脚本采用 [Apache-2.0 许可协议](https://github.com/OrsonKrennlc/agentic-design/blob/main/LICENSE) 开放使用。
- **文档发布与维护规范**：见仓库根目录的 [CONTRIBUTING.md](https://github.com/OrsonKrennlc/agentic-design/blob/main/CONTRIBUTING.md)。

<a id="about-directory"></a>

## 贡献文章 {#contribute-articles}

如果你在真实项目里摸索出了一套好用的 Agent 协作技巧，或者发现某篇教程缺少某个客户端的最新截图和步骤，可以直接向开源仓库提交文章新增或修改请求。

### 在 GitHub 仓库提交变更请求 {#article-pull-request}

1. **Fork 并克隆仓库**：在 [github.com/OrsonKrennlc/agentic-design](https://github.com/OrsonKrennlc/agentic-design) 点击 **Fork**，再将自己名下的仓库克隆到本地并新建一个工作分支（例如 `docs/add-sketch-tip`）。
2. **新增或修改文章文件**：
   - 修改现有页面时，直接编辑对应的文稿，保持原有的文件目录（slug）和已公开的章节锚点不变；如果必须替换旧小节名，在 Markdown 中保留旧锚点别名（`<a id="旧锚点"></a>`），并在对应章节的 `aliases` 中登记，避免外部书签失效。
   - 新增文章时，参考下方[写作规范与模板](#writing-template)，按 `drafts/<section>/<slug>/index.md` 的位置新建 Markdown 文章，目录名使用小写英文、数字和连字符。
3. **本地运行检查与预览**：提交前在仓库根目录执行以下命令，确认类型检查、构建产物和浏览器测试均通过（需 Node.js 24 环境）：

```bash
npm ci
npm run check
npm run build
npx playwright install chromium webkit
npm test
```

4. **发起 Pull Request（PR）并列明改动**：推分支到你的仓库后在 GitHub 发起 PR。PR 描述里写清三件事：
   - 本次**新增或修改的页面路径**（例如 `/tips/#use-sketches`）及影响范围；
   - 如果涉及模型价格、套餐限制或客户端入口变动，注明**官方文档来源与核对日期**；
   - 说明你本地已跑过哪些检查（如 `npm run check`、`npm run build`、手机和桌面预览）。

### 写作规范与模板 {#writing-template}

<a id="website-release"></a>

#### 正文、配图与引用要求

1. **直接写操作、原因和结果**：面向会用 Figma、刚开始用 Agent 的设计师写作。保留 `Agent`、`Figma`、`MCP`、`Skill` 等必要术语，把操作步骤、触发条件和能看到的预期结果写实，不堆空泛概念。
2. **事实与脱敏底线**：涉及模型能力、付费套餐或第三方工具限制时，必须核对官方页面并写明核对日期。所有举例用的 PRD、Figma 链接与截图不得包含未公开产品名称、真实客户数据或私人文件节点 ID。
3. **配图与组件规范**：
   - 配图放在本篇文章同级的 `images/` 目录下，使用 PNG 格式，在正文中配合清晰的替代文本（`alt`）说明图意，不要放纯装饰图。
   - 表格使用标准对照表，提示词和命令使用代码块，避免在正文中用大段加粗标签充当排版。

#### Markdown 文章模板

```markdown
---
title: "文章标题（简明直接，2-12字）"
path: "/intro/article-slug/"
section: "intro"
order: 50
description: "一句话说明设计师读完后能完成什么任务。"
anchors:
  - id: "section-one"
    title: "第一部分标题"
  - id: "section-two"
    title: "第二部分标题"
---

# 文章标题

开头两句话交代适用时机与目标。

## 第一部分标题 {#section-one}

写明输入材料、具体操作步骤或规则。

## 第二部分标题 {#section-two}

写明示例结果、核对点或常见问题处理。
```

模板文件见 [templates/article/index.md](https://github.com/OrsonKrennlc/agentic-design/blob/main/templates/article/index.md)。发布流程见 [CONTRIBUTING.md](https://github.com/OrsonKrennlc/agentic-design/blob/main/CONTRIBUTING.md#维护文档网站)。

## 贡献设计 skill {#contribute-skills}

如果你在每轮对话里都要反复提醒 Agent 同一套规矩（例如“B 端列表的空状态必须区分首次无数据和搜索无结果”“弹窗确认不能丢掉表单现场”），就值得把这些规则写成一份独立的 Skill。

### 编写自己的 skill {#write-a-skill}

<a id="when-to-write-skill"></a>
<a id="skill-anatomy"></a>

写一个大家都能安全复用的设计 skill，关键在于把“方法规则”和“私人项目内容”彻底拆开。开工前先定清四件事：

1. **适用任务与边界（写进 `description`）**：一句话讲清这个 skill 管什么、不管什么。例如“用于评审后台表单的校验状态与边界提示；不用于前端代码实现或视觉海报设计”。边界写清后，Agent 在多 skill 并存时才不会误触发。
2. **所需材料与只读约束**：明确告诉 Agent 启动前必须先看哪些材料（PRD、组件库节点或定稿参考），以及默认只读哪里、允许写回哪里。缺少材料时要先停下来问，不能自己编数值。
3. **执行步骤与检查清单**：把平时做设计或评审时的检查顺序拆成可核对的条目（例如先查布局结构、再查控件实例引用、最后查异常与空态），避免使用“合理提示”“优化体验”这种不可验证的表述。
4. **交付格式与自包含原则**：规定最终输出是一份纯黑 `Interaction` 板、一段 Markdown 评审报告，还是一个 Figma Section。每个 skill 文件夹必须自包含，不能依赖仓库里另一个 skill 才能工作，也不要假设使用者已经安装特定的私有工具。

### skill 模板 {#skill-template}

<a id="skill-example"></a>

#### 最小 skill 目录结构 {#skill-directory}

仓库的每个 skill 都存放在 `skills/<skill-name>/` 下，目录名与 `SKILL.md` 里的 `name` 必须完全一致（只用小写字母、数字和连字符，不超过 64 个字符）：

```text
skills/your-design-skill/
├── SKILL.md                  # 必填：YAML 头 + 核心工作流正文
├── references/               # 选填：被 SKILL.md 用相对路径引用的细则或去标识例稿
│   └── checklist.md
└── agents/                   # 选填：部分客户端的展示元数据
    └── openai.yaml
```

#### 可直接填写的 `SKILL.md` 模板

仓库打包脚本对 YAML 头做了精简校验，目前只支持 `name` 和 `description` 两个单行字段（`description` 不超过 1024 个字符）。复制下面模板开始写即可：

```markdown
---
name: your-design-skill
description: 依据团队交互与设计规范，完成 [适用场景]；不用于 [明确排除的边界任务]。
---

# [skill 中文标题]

一句话说明本 skill 帮助设计师交付什么产物。

## 1. 适用范围与读写边界
- 输入材料：需要用户提供 [PRD / Figma 节点链接 / 参考样例]。
- 读写约定：默认只读参考区和组件库，仅在用户指定的目标区域写入；连接只读时交付可复制的文字草稿。
- 缺失规则处理：遇到未定义的产品规则单列在「待确认清单」，不得把猜测写成既定结论。

## 2. 执行步骤
1. 读取输入材料并确认版本，先核对已有页面状态再展开细节。
2. 按 [核心检查项，如空状态 / 表单校验 / 按钮禁用态] 逐项检查或生成画面。
3. 如果需要加载细分细则，阅读 [检查细则](references/checklist.md)。

## 3. 交付与检查
- 交付物：[说明产出格式、尺寸或文本结构]。
- 核对要点：列出 2 至 4 条可直接逐项打钩的验收标准，并明确区分静态设计核对与真实运行测试。
```

### 打包校验与试跑 {#test-a-skill}

<a id="install-and-test"></a>
<a id="skill-maintenance"></a>

写完 skill 后，必须先在本地通过**结构打包检查**和**实际客户端试跑**，不要只凭肉眼读一遍就提 PR。

#### 1. 运行仓库打包与脱敏检查

确保电脑有 Python 3.10+（无需额外第三方库），在仓库根目录运行：

```bash
python3 scripts/package_skills.py
python3 scripts/package_skills.py --check
```

脚本会自动校验以下五项，并重新生成 `dist/<skill-name>.zip`、`dist/flat/<skill-name>.zip` 和 `dist/SHA256SUMS`：

- 目录名与 `SKILL.md` 的 `name` 格式一致，`description` 非空且在长度限制内；
- `SKILL.md` 与 `references/` 里没有指向 skill 目录外部的断链或符号链接；
- 没有残留 `.DS_Store`、隐藏文件或 `__pycache__`；
- 文本内没有包含本机用户路径（如 `/Users/...`）或私人 Figma 文件与节点链接；
- 如果修改了现有的 `web-prototype-design` 或 `web-interaction-spec`，需按 [CONTRIBUTING.md · Web 工作流版本](https://github.com/OrsonKrennlc/agentic-design/blob/main/CONTRIBUTING.md#web-工作流版本) 同步版本号，不可直接覆盖已发布版本目录。

#### 2. 在实际客户端里做一次干净试跑

把刚打出的标准 ZIP（或 skill 文件夹）装进至少一个客户端（如 Antigravity、Codex、Claude Code 或 WorkBuddy），新开一个干净对话，拿一套不含任何内部隐私的练习 PRD 和测试画布跑一遍：

- 确认 Agent 能识别并真正加载到你写的 `SKILL.md` 和 `references/`；
- 检查它是否真的遵守了只读约束与待确认清单要求；
- 如果涉及 Figma 写入，在专门的测试文件里检查结果图层和排版，不覆盖任何工作稿。

### 在 GitHub 仓库提交变更请求 {#skill-pull-request}

确认校验与试跑无误后，在 GitHub 提交 Pull Request：

1. **PR 中应包含的文件**：
   - `skills/<skill-name>/` 下的全部源文件（`SKILL.md`、用到的 `references/` 及可选的 `agents/openai.yaml`）；
   - 运行 `python3 scripts/package_skills.py` 后更新的 `dist/` 对应安装包和 `dist/SHA256SUMS`（或按仓库当前要求随附）；
   - 如果修改了站点目录或 skill 下载列表，同步更新对应的页面入口。
2. **PR 描述中必须附上的试跑记录**：
   - 写明这个 skill 解决了哪一类设计场景、和现有三个 skill（`web-prototype-design`、`web-interaction-spec`、`tvos-interaction-spec`）有什么边界区别；
   - 附上**实际试跑结果**：用了哪个客户端和模型、拿什么脱敏练习任务测的、Agent 的实际表现如何（不要贴私人 Figma 链接或内部产品截图）；
   - 确认 `python3 scripts/package_skills.py --check` 已通过。

## 反馈 {#feedback}

如果你在使用手册时发现某个页面步骤已经和客户端最新版界面对不上、外部官方链接失效，或者按教程一步步操作却卡住无法复现预期结果，欢迎直接提 Issue。把环境信息和卡住的准确位置附全，维护者就能更快定位问题出在文档、提示词还是某个客户端的变化上。

### 反馈入口 {#where-to-report}

- **新建反馈（GitHub Issues）**：[github.com/OrsonKrennlc/agentic-design/issues/new](https://github.com/OrsonKrennlc/agentic-design/issues/new)
- **先搜是否已有同类问题**：[github.com/OrsonKrennlc/agentic-design/issues](https://github.com/OrsonKrennlc/agentic-design/issues)

（当前仓库未启用独立的表单化 Issue 模板，点击上方「新建反馈」后，把下面模板粘贴进正文填写即可。）

### 需要附上哪些复现信息 {#repro-checklist}

提交之前，先对照下面五项准备信息；另外请注意**脱敏**：不要在截图或日志里露出公司内部项目名称、真实客户数据或私人 Figma 文件链接：

1. **出错的页面链接与具体小节**：贴出你看到的那一页网址（比如 `/setup/connect-figma/#figwright`），说明哪一步文字或命令和实际不符。
2. **客户端、模型与操作系统**：写清用的是哪个客户端（例如 WorkBuddy、Antigravity、Codex、Claude Code 及大致版本号）、选了哪个模型、电脑是 macOS 还是 Windows。
3. **Figma 连接方式与账号状态**：说明连的是官方远程 MCP、本地 Figwright 还是只做文字草稿；如果是 Figwright，写明插件面板显示的是 `Connected` 还是 `Waiting`；如果是官方 MCP，写明账号大概的席位类型（Starter / Dev / Full）。
4. **当前使用的 Skill 与工作流版本**：打开实际加载的 `SKILL.md`，看顶部写的版本号（例如 `工作流版本：1.0.3`），同时注明有没有连带更新 `references/`。
5. **卡住的步骤与原文报错**：尽量贴出客户端折叠栏里工具返回的原文报错，或者脱敏后的界面截图；如果是原型和说明问题，附上你发给 Agent 的提示词片段。

### 可直接复制的反馈模板 {#issue-template}

```markdown
### 1. 涉及页面与小节
- 页面链接：例如 https://www.orsonkrennlc.cc.cd/agentic-design/setup/connect-figma/#figwright
- 问题类型：步骤无法复现 / 链接失效 / 客户端界面已变化 / skill 规则疑问

### 2. 使用环境
- 操作系统：macOS / Windows
- 客户端与版本：例如 Google Antigravity / WorkBuddy / Codex / Claude Code
- 使用的模型：例如 Gemini 4 Hydrogen / GPT-6.2 Sol / Claude Sonnet 5.5
- Figma 连接方式：官方远程 MCP / 本地 Figwright（插件版本）/ 仅文字模式
- 加载的 skill 版本：例如 web-prototype-design 1.0.3

### 3. 复现步骤与预期/实际结果
1. 我执行了哪一步：
2. 本来预期看到什么：
3. 实际发生了什么（可附脱敏后的报错全文或截图）：
```
