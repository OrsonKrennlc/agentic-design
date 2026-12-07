---
title: "Agent列表"
path: "/intro/agents/"
section: "intro"
order: 50
description: "按支持平台、操作界面、Skill 加载能力和 Figma 连接方式整理主流 Agent 客户端。"
---

# Agent列表

对于设计师来说，客户端选错往往意味着“模型很强，但 Skill 放不进去”或者“连不上本地 Figma”。下面按平时能接触到的 8 个主流入口整理对照。

所有平台功能、界面入口和连接能力均核对于 **2026 年 12 月 7 日**。部分能力会随订阅档位和所在地区变化，具体是否收费与各档额度限制见[选择智能体](/setup/choose-agent/)。

## 主流 Agent 客户端对照表

| 客户端 | 支持平台与界面 | 常用内置或可选模型 | Skill 怎么加载 | Figma 连接能力 | 官方文档来源 |
| --- | --- | --- | --- | --- | --- |
| ChatGPT（网页 / 桌面） | Web、macOS、Windows（GUI） | GPT 系列（GPT-6.2 Astra / Sol 需支持的工作流与套餐，普通聊天页默认不含） | 常规对话中把 `SKILL.md` 和参考文件作为附件上传 | 网页/桌面端内可开启官方 Figma 应用生成 FigJam 图表；要读写现有 Figma Design 文件需转用 Codex | [ChatGPT 下载](https://chatgpt.com/download/) · [ChatGPT 连接应用](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt) |
| Codex（桌面端 / CLI / IDE） | macOS、Windows 桌面端，终端 CLI 与 IDE 扩展（GUI / TUI / CLI） | OpenAI GPT 系列（Free/Go 含基础本地额度，Plus/Pro/Team 解锁更高阶模型） | 放入项目 `.agents/skills/` 或用户 `~/.agents/skills/`，用 `$技能名` 呼出 | 支持添加 Figma 官方远程 MCP（`https://mcp.figma.com/mcp`）或本地 Figwright | [Codex 文档](https://learn.chatgpt.com/docs/codex/cli) · [Codex 套餐说明](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) |
| Claude（网页 / Desktop） | Web、macOS、Windows（GUI） | Claude Opus 5.5、Sonnet 5.5 等（视套餐而定） | 开启 Code execution 后，在 `Customize → Skills` 上传标准 ZIP | 可连官方 Figma Connector 生成 FigJam；桌面端也可配本地 MCP | [Claude 下载](https://claude.com/download) · [Claude FigJam 连接](https://help.figma.com/hc/en-us/articles/37883260397975-Create-FigJam-diagrams-with-Claude) |
| Claude Code | macOS、Linux、Windows 终端及 IDE 扩展（TUI / CLI / GUI） | Claude Opus 5.5、Sonnet 5.5；也可配置兼容 API（如 DeepSeek） | 放入项目 `.claude/skills/` 或用户 `~/.claude/skills/`，用 `/技能名` 呼出 | 支持安装 Figma 官方插件接入远程 MCP，也可配置本地 Figwright | [Claude Code 安装](https://code.claude.com/docs/en/setup) · [DeepSeek 接入说明](https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code/) |
| Google Antigravity | macOS、Linux、Windows 独立应用、IDE 与 CLI（GUI / CLI） | Gemini 4 Hydrogen（免费档可用）、Neon、Carbon 及配套 Claude 模型（依 Pro/Ultra/企业套餐开放） | 放入工作区 `.agents/skills/` 或全局 `~/.gemini/config/skills/`，对话中点名即可 | 通过自定义 MCP 接入本机 Figwright；也可同时接入其他本地工具服务 | [Antigravity 下载](https://antigravity.google/download) · [Antigravity MCP 文档](https://antigravity.google/docs/mcp/) |
| Cursor | macOS、Windows、Linux 编辑器（GUI） | 内置 Composer 等模型；Premium 起可按列表价或额度调用第三方 GPT、Claude、Gemini | 支持项目内规则与技能目录配置 | 在 `Tools & MCP` 添加 Figma 官方插件 / 远程 MCP，或接本地 Figwright | [Cursor 下载](https://cursor.com/download) · [Cursor 模型与套餐](https://cursor.com/docs/account/pricing/legacy-cursor-plans) |
| TRAE 中国版 | macOS、Windows 桌面 IDE（GUI） | 内置 Seed、DeepSeek V4.1 Flash 等，支持配置自接 API（Free 仅 Auto 模式，Pro 起自由选模型） | 放入 `.trae/skills/` 或从「设置 → 技能与命令」导入本地包 | 内置教程支持 Figma AI Bridge 读稿；写回画布可配本地 Figwright MCP | [TRAE 官网](https://www.trae.cn/) · [TRAE Figma MCP 教程](https://docs.trae.cn/ide_tutorial-mcp-figma) |
| WorkBuddy 中国版 | macOS、Windows 桌面客户端（GUI） | 内置混元等模型，可自接 MiniMax、Kimi 等兼容 API | 在「专家·技能·连接器 → 技能 → 添加技能」导入标准 ZIP 或 Flat ZIP | 在「自定义连接器」中添加本地 `npx -y @figwright/mcp@latest` 连接 Figma 桌面端 | [WorkBuddy 下载](https://www.workbuddy.cn/app-download/) · [WorkBuddy 连接器说明](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector) |

## 按场景快速缩圈

- **国内网络直接可用、不想折腾命令行**：先看 WorkBuddy 中国版或 TRAE 中国版，图形界面就能导入技能包和配连接器。
- **已有 Claude 或 ChatGPT 付费订阅**：直接用对应桌面客户端或 Codex / Claude Code，Figma 官方远程 MCP 的认证流程最省心。
- **想先免费试跑本地读图与 Figma 读写**：Google Antigravity 免费档（默认 Gemini 4 Hydrogen）配合本地开源 Figwright，不需要购买 Figma 付费开发席位就能跑通读写流程。

确定了中意的客户端之后，进入[选择智能体](/setup/choose-agent/)对比具体付费和免费档限制，再完成工作区与连接配置。
