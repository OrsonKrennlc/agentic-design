---
title: "安装 skill"
path: "/practice/install-skills/"
section: "practice"
order: 30
description: "在各客户端安装设计 skill 包，核对工作流版本，并提供标准 ZIP、Flat ZIP 与 TV skill 下载入口。"
anchors:
  - id: "automatic-install"
    title: "让 Agent 自动安装"
  - id: "installation-options"
    title: "手动安装速览与压缩包说明"
  - id: "platform-overview"
    title: "各平台安装方式速览"
  - id: "zip-formats"
    title: "两种压缩包怎么选"
  - id: "platform-steps"
    title: "分平台安装步骤"
  - id: "chatgpt-codex"
    title: "ChatGPT（本地 Codex 环境）"
  - id: "chatgpt-web"
    title: "ChatGPT 常规对话（桌面 / 网页）"
  - id: "claude-web"
    title: "Claude 网页端 / Desktop"
  - id: "claude-code"
    title: "Claude Code"
  - id: "antigravity"
    title: "Antigravity"
  - id: "workbuddy"
    title: "WorkBuddy"
  - id: "trae"
    title: "TRAE / TraeWork"
  - id: "check-and-update"
    title: "安装后核对与更新"
  - id: "downloads"
    title: "skill 包清单与下载"
    aliases:
      - "skills"
      - "downloads-heading"
  - id: "tv-interaction-spec"
    title: "TV 端交互说明 skill 与模板"
---

# 安装 skill

实战前需要安装本仓库提供的设计 skill 包（核心是 `web-prototype-design` 和 `web-interaction-spec`，另附电视端的 `tvos-interaction-spec`）。它们规定了怎么拆 PRD、怎么引用组件实例、怎么排纯黑 `Interaction` 画板，以及怎么写交互审查证据。

再次提醒：skill 包只管“工作规范”，本身不含 Figma 访问权限。连接 Figma 请参考[连接 Figma](/setup/connect-figma/)。

## 让 Agent 自动安装 {#automatic-install}

如果你用的是支持读取仓库链接并写本地目录的桌面端或命令行客户端（如 Antigravity、Codex、Claude Code），新开一个对话粘贴下面这段话，按系统弹窗允许访问仓库与写入 skill 目录即可：

```text
阅读这个仓库的说明，帮我将 skills/ 下的全部 skill 安装到当前使用的 Agent 中：
https://github.com/OrsonKrennlc/agentic-design
请根据当前环境选择正确的安装方式，保留完整 skill 文件夹和参考资料。
完成后列出已安装的 skill 和安装位置；需要我完成的步骤，请给出具体操作。
```

## 手动安装速览与压缩包说明 {#installation-options}

如果客户端不支持自动安装，或者你希望自己管理 skill 文件夹，可以按所属平台手动导入。

### 各平台安装方式速览 {#platform-overview}

| 平台 | 推荐安装包 | 存放目录或入口 | 对话中如何呼出 |
| --- | --- | --- | --- |
| ChatGPT（本地 Codex） | 标准 ZIP 解压后的完整文件夹 | 工作区 `.agents/skills/` 或用户 `~/.agents/skills/` | 输入 `$skill-name` 或 `@skill-name` |
| ChatGPT 常规对话 | 解压后取出需要的文件 | 当前对话附件（仅本轮有效） | 在消息里说明按附件执行 |
| Claude（网页 / Desktop） | 标准 ZIP（无需解压） | Customize → Skills → Upload a skill | 对话中直接点名 skill 名称 |
| Claude Code | 标准 ZIP 解压后的完整文件夹 | 工作区 `.claude/skills/` 或用户 `~/.claude/skills/` | 输入 `/skill-name` 或直接点名 |
| Google Antigravity | 标准 ZIP 解压后的完整文件夹 | 工作区 `.agents/skills/` 或用户 `~/.gemini/config/skills/` | 对话中直接点名 skill 名称 |
| WorkBuddy | 标准 ZIP 或 Flat ZIP | 专家面板的 skill 管理入口 | 对话中直接点名 skill 名称 |
| TRAE / TraeWork | 解压文件夹或 Flat ZIP | 工作区 `.trae/skills/` 或「设置 → skill 与命令」 | 对话中直接点名 skill 名称 |

### 两种压缩包怎么选 {#zip-formats}

- **标准 ZIP（`dist/<skill-name>.zip`）**：压缩包里面带一层同名文件夹（例如 `web-prototype-design/SKILL.md`），适合解压放进项目目录，也适合直接上传给 Claude。
- **Flat ZIP（`dist/flat/<skill-name>.zip`）**：打开压缩包第一层直接就是 `SKILL.md`，适合明确报错“根目录未找到 SKILL.md”的导入器。

无论用哪种格式，都必须完整保留里面的 `references/` 子目录，不能只复制一个 `SKILL.md` 进去，否则 Agent 读到交互模式或画布规范引用时会缺文件。

## 分平台安装步骤 {#platform-steps}

以下以安装 `web-prototype-design` 和 `web-interaction-spec` 为例。

### ChatGPT（本地 Codex 环境） {#chatgpt-codex}

1. 从下方下载两个 skill 的**标准 ZIP**并解压，得到完整文件夹。
2. 将两个文件夹复制到工作区 `.agents/skills/` 或全局 `~/.agents/skills/`（Windows 路径为 `%USERPROFILE%\.agents\skills\`）。

```bash
mkdir -p .agents/skills
cp -R /实际解压位置/web-prototype-design .agents/skills/
cp -R /实际解压位置/web-interaction-spec .agents/skills/
```

3. 在 Codex 新开对话，输入 `$web-prototype-design` 确认能自动补全。

### ChatGPT 常规对话（桌面 / 网页） {#chatgpt-web}

常规聊天页没有持久化 skill 目录。使用时把解压出的 `SKILL.md` 和用到的 `references/*.md` 拖进当前对话框作为附件，并在提示词开头写明“严格按附件里的 skill 规则执行”。

### Claude 网页端 / Desktop {#claude-web}

1. 下载标准 ZIP，**不要解压**。
2. 在 Claude 设置中开启 **Code execution and file creation**。
3. 打开 **Customize → Skills → Create skill → Upload a skill**，分别上传并启用。

### Claude Code {#claude-code}

将解压后的完整 skill 文件夹放进当前工作区的 `.claude/skills/` 或全局 `~/.claude/skills/`。重启会话后在终端里输入 `/web-prototype-design` 即可触发。

### Antigravity {#antigravity}

1. 下载标准 ZIP 并解压完整文件夹。
2. 放到工作区根目录 `.agents/skills/`，或用户目录 `~/.gemini/config/skills/`。
3. 新建对话，直接在任务开头写“使用 web-prototype-design”。

### WorkBuddy {#workbuddy}

1. 下载标准 ZIP（如果导入弹窗提示找不到入口文件，改用 Flat ZIP）。
2. 进入 **专家面板的 skill 管理入口**，选中本地压缩包导入并启用开关。

### TRAE / TraeWork {#trae}

将解压后的 skill 文件夹复制到工作区 `.trae/skills/`，或者进入「设置 → skill 与命令 → 导入本地 skill」直接选择 Flat ZIP 导入。

## 安装后核对与更新 {#check-and-update}

装好之后，不要立刻进实战。先新开一个对话发下面这段核对指令，确认两件事：**Agent 真的读到了 `SKILL.md` 和 `references/`**，且**工作流版本与提示词生成器一致（当前为 `1.0.3`）**：

```text
请检查 web-prototype-design、web-interaction-spec 和 tvos-interaction-spec 是否已安装：
1. 逐个读取它们的 SKILL.md 顶部工作流版本号，并列出 references/ 里包含的参考文件。
2. 说明当前环境是否已连接 Figma，具备只读还是写入权限。
此轮只做核对，不要修改本地或画布上的任何内容。
```

提示词生成器里的每段指令都会要求 Agent 先核对 `工作流版本：1.0.3`。遇到版本不一致时，重新下载新版 ZIP 覆盖旧文件夹（连同 `references/` 一起替换，避免新旧参考文档混在一起），然后新开一个对话让 Agent 重新加载。要卸载时，删除对应目录里的 skill 文件夹或在客户端开关里移除即可。

## skill 包清单与下载 {#downloads}

<a id="skills"></a>
<a id="downloads-heading"></a>

所有安装包均包含 Apache-2.0 许可协议，当前 Web 工作流配套版本为 **v1.0.3**（对应 [版本清单](/dist/versions/1.0.3/manifest.json) 与 [SHA256SUMS](/dist/SHA256SUMS)）：

| skill 名称 | 适用任务 | 标准 ZIP | Flat ZIP |
| --- | --- | --- | --- |
| `web-prototype-design` | 通读 PRD 做全局规划，在 Figma 制作可编辑 Web 原型与关键状态 | [下载标准 ZIP](/dist/web-prototype-design.zip) | [下载 Flat ZIP](/dist/flat/web-prototype-design.zip) |
| `web-interaction-spec` | 对照 PRD 对原型做对抗性审查，编写 `Interaction` 说明板与审查报告 | [下载标准 ZIP](/dist/web-interaction-spec.zip) | [下载 Flat ZIP](/dist/flat/web-interaction-spec.zip) |
| `tvos-interaction-spec` | 为电视端界面编写遥控器焦点与六键 `Controls` 交互说明 | [下载标准 ZIP](/dist/tvos-interaction-spec.zip) | [下载 Flat ZIP](/dist/flat/tvos-interaction-spec.zip) |

## TV 端交互说明 skill 与模板 {#tv-interaction-spec}

如果你的实际工作涉及 TV OS 或 WhaleTV 等电视系统，可以单独下载上方的 `tvos-interaction-spec`。与本实战的 Web 规范不同，电视端每个状态画面必须写齐 `Screen Design`、`Entry Point`、`Interaction` 和遥控器六键 `Controls`（`UP / DOWN / LEFT / RIGHT / BACK / OK` 及返回焦点落点）。使用时复制下面模板替换方括号内容即可：

```text
使用 tvos-interaction-spec，在 [Figma 链接] 中完成电视端交互说明：

需求：为 [目标模块或页面编号] 编写交互说明。
只读参考：阅读 [PRD 文档] 和 [目标页面所在 Section 名] 中的画面，参考 [定稿说明 Section 名] 的语言、结构与版式。
唯一可写区域：在新建空白目标 [目标 Section 名] 中生成或更新说明板。

规则要求：
1. 每个状态写齐 Screen Design、Entry Point、Interaction 与 Controls。
2. Controls 按每张图实际焦点写清遥控器六键与返回键焦点落点。
3. 本轮只写交互说明，不修改原 UI；缺失规则集中列出，不要自行补成既定规则。
```

skill 装好并核对版本通过后，下一步进入[准备产品需求文档与参考资料](/practice/prepare-materials/)，备齐本次案例的 PRD 和 Figma 练习区。
