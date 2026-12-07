---
title: "连接 Figma"
path: "/setup/connect-figma/"
section: "setup"
order: 40
description: "对比插件和 MCP 两种接入方式，按客户端完成 Figma 连接配置并确认读写边界。"
anchors:
  - id: "plugin"
    title: "插件"
  - id: "mcp"
    title: "MCP"
    aliases:
      - "official-connections"
      - "connect-official-mcp"
  - id: "chatgpt"
    title: "在 ChatGPT 中连接 Figma"
  - id: "figwright"
    title: "使用本地 Figwright"
  - id: "workbuddy"
    title: "在 WorkBuddy 中启用 Figwright"
  - id: "test-connection"
    title: "测试连接"
---

# 连接 Figma

连 Figma 只有两条主路：**走客户端官方插件（或 Connector）**，或者 **配置 MCP 服务**。选哪条取决于你的客户端支持什么，以及你需不需要把原型和说明板直接写回 Figma Design 文件。

| 方案 | 读写能力 | 对 Figma 账号与运行环境的要求 | 适合场景 |
| --- | --- | --- | --- |
| 客户端插件 / Connector（ChatGPT、Claude） | 主要用于读取参考并生成 **FigJam** 流程图；IDE 内官方插件内部会同时拉起官方 MCP | 需要能登录 Figma OAuth；写回 Design 文件仍受席位与文件权限限制 | 只在聊天页画流程图，或在 Claude Code / Cursor 里一键启用官方连接 |
| Figma 官方远程 MCP（`https://mcp.figma.com/mcp`） | 支持读取设计上下文；在满足账号席位与文件权限的前提下，可通过 `use_figma` 写入 Design 图层 | 网页 OAuth 登录；写团队文件通常需要 Full 席位与 Can edit 权限，Starter 账号每月限 20 次读调用（[官方限额说明](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/)） | 客户端支持远程 MCP，且团队已配齐席位、希望免装本地插件 |
| 本地 Figwright（社区开源） | 读写当前打开的 Figma Design 节点、样式、变量并导出截图（140+ 工具） | 需运行 **Figma Desktop**（仅桌面端支持加载本地开发插件）、Node.js（`20.19+` 或 `22.12+`）及对目标文件的编辑权限（[Figwright 仓库](https://github.com/awdr74100/figwright)） | 使用 Antigravity、WorkBuddy、TRAE，或用免费 Figma 账号完成读写实战 |

## 插件 {#plugin}

如果你用的是面向日常对话的桌面或网页客户端（如 ChatGPT 或 Claude），最直接的接法是在客户端的插件或连接器商店里启用官方集成。

### 在 ChatGPT 中连接 Figma {#chatgpt}

1. 打开 ChatGPT 桌面端或网页端设置，进入 **Plugins / Connected Apps**，搜索 **Figma** 并安装开启。
2. 弹出授权页面时，登录有练习文件访问权限的 Figma 账号，核对授权范围后点允许（看不到插件入口时，先核对当前工作区和账号套餐是否开放连接应用）。
3. 在新对话中输入 `@Figma`，贴入一段脱敏后的需求流程，可以让它生成一个 FigJam 流程图链接并在浏览器中认领到草稿。

能力边界要注意：ChatGPT 常规聊天页里的 Figma 插件**用于生成 FigJam 图表**，不能直接把可编辑 UI 组件或纯黑 `Interaction` 说明板写进现有的 Figma Design 文件。要读写现有 Design 画板，需要切换到 Codex 并配置下方的 MCP。参考资料：[OpenAI 连接应用说明](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt) · [Figma 官方说明](https://help.figma.com/hc/en-us/articles/35326636109975-Use-ChatGPT-with-Figma)。

在 Claude 网页端和 Desktop 中，也可以通过内置的 **Figma Connector** 生成 FigJam 图表（[Claude 连接说明](https://help.figma.com/hc/en-us/articles/37883260397975-Create-FigJam-diagrams-with-Claude)）；如果需要读写 Design 文件，则在 Claude Code 中安装官方插件或接本地 MCP。

## MCP {#mcp}

<a id="official-connections"></a>
<a id="connect-official-mcp"></a>

如果你用的客户端是 Codex、Claude Code、Cursor、Antigravity、TRAE 或 WorkBuddy，就需要走 MCP。你可以二选一：接 **Figma 官方远程 MCP**，或接 **本地 Figwright**。

### 方式 A：配置 Figma 官方远程 MCP

在 Claude Code 或 Cursor 等官方重点支持的客户端里，优先在插件市场安装官方 Figma 插件（它会一并打包官方引导 skill `figma-use`）；如果需要在 Codex 等支持远程地址的客户端里手动配置，将下面这段合入配置文件（也可从仓库 `examples/mcp/figma-remote.codex.toml` 复制）：

```toml
# 官方远程 MCP；首次调用时在支持的客户端里完成 Figma OAuth 登录
[mcp_servers.figma]
url = "https://mcp.figma.com/mcp"
```

保存并重启客户端后，首次触发读节点工具会弹出浏览器让你登录 Figma 并点 **Allow access**。注意两点：

- 只有远程 MCP（`https://mcp.figma.com/mcp`）支持画布写入工具 `use_figma`，Figma 桌面端自带的本地 Dev Mode MCP 桥梁仅支持读取设计上下文（[Figma MCP 官方文档](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/)）。
- 使用官方 `use_figma` 写回前，客户端还需要加载官方配套的 `figma-use` skill（例如在 Claude Code / Cursor 官方插件中自带），否则模型容易在参数结构上出错。

### 方式 B：使用本地 Figwright {#figwright}

Figwright 通过本机运行的 MCP 服务和 Figma 桌面端的开发插件建立双向通信，适合国内客户端（WorkBuddy、TRAE）、Google Antigravity，以及在免费 Figma 账号下练习读写操作。

配置分三步：

1. **检查运行环境**：确认电脑装有 Figma Desktop（浏览器版 Figma 无法加载本地开发插件）和 Node.js `20.19+` 或 `22.12+`。在终端输入 `node -v` 核对版本。
2. **在客户端添加 Figwright MCP**：对于使用 JSON 配置的客户端（如 Antigravity、Claude Code、Cursor），把下面这段加入对应 MCP 配置文件（仓库示例：`examples/mcp/figwright.json`）；如果是 Codex，则合并 `examples/mcp/codex-figwright.toml`：

```json
{
  "mcpServers": {
    "figwright": {
      "command": "npx",
      "args": ["-y", "@figwright/mcp@latest"]
    }
  }
}
```

3. **在 Figma 桌面端加载并启动插件**：从 [Figwright Releases](https://github.com/awdr74100/figwright/releases/latest) 下载最新插件压缩包并解压。打开 Figma 桌面端里的练习文件，依次点击顶部菜单 **Plugins → Development → Import plugin from manifest…**，选中解压出来的 `manifest.json`。之后每次做练习前，从 **Plugins → Development → Figwright** 启动插件，确认面板显示 **Connected**。

> 收起插件面板时，可以在 Figma 插件界面选择让它 **Run in background**，避免切回客户端对话时连接断开。

### 在 WorkBuddy 中启用 Figwright {#workbuddy}

WorkBuddy 中国版不需要手改 JSON 文件，在图形界面里按下面三步添加即可（[WorkBuddy 连接器官方文档](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector)）：

1. 在桌面端打开 专家面板中的 **连接器 → 自定义连接器**，新建一条本地连接。
2. 命令填写 `npx`，参数依次填写 `-y` 和 `@figwright/mcp@latest`。
3. 回到连接器列表，按界面提示信任并启用 Figwright。新建任务时，在输入框下方的连接器开关里确认它处于开启状态，再在 Figma 桌面端启动 Figwright 插件看到 `Connected`。

## 测试连接 {#test-connection}

把练习文件打开并让连接器就绪后，不要一上来就跑整套原型。先去[试运行](/setup/try-out/)跑一个只读小任务，确认 Agent 能找到正确的文件和画板，再装 skill 包。
