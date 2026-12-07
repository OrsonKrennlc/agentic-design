---
title: "反馈"
path: "/about/feedback/"
section: "about"
order: 40
description: "文档内容有误、官方链接失效或教程步骤无法复现时，按要求附上环境与复现信息前往 GitHub Issues 提交反馈。"
anchors:
  - id: "where-to-report"
    title: "反馈入口"
  - id: "repro-checklist"
    title: "需要附上哪些复现信息"
  - id: "issue-template"
    title: "可直接复制的反馈模板"
---

# 反馈

如果你在使用手册时发现某个页面步骤已经和客户端最新版界面对不上、外部官方链接失效，或者按教程一步步操作却卡住无法复现预期结果，欢迎直接提 Issue。把环境信息和卡住的准确位置附全，维护者就能更快定位问题出在文档、提示词还是某个客户端的变化上。

## 反馈入口 {#where-to-report}

- **新建反馈（GitHub Issues）**：[github.com/OrsonKrennlc/agentic-design/issues/new](https://github.com/OrsonKrennlc/agentic-design/issues/new)
- **先搜是否已有同类问题**：[github.com/OrsonKrennlc/agentic-design/issues](https://github.com/OrsonKrennlc/agentic-design/issues)

（当前仓库未启用独立的表单化 Issue 模板，点击上方「新建反馈」后，把下面模板粘贴进正文填写即可。）

## 需要附上哪些复现信息 {#repro-checklist}

提交之前，先对照下面五项准备信息；另外请注意**脱敏**：不要在截图或日志里露出公司内部项目名称、真实客户数据或私人 Figma 文件链接：

1. **出错的页面链接与具体小节**：贴出你看到的那一页网址（比如 `/setup/connect-figma/#figwright`），说明哪一步文字或命令和实际不符。
2. **客户端、模型与操作系统**：写清用的是哪个客户端（例如 WorkBuddy、Antigravity、Codex、Claude Code 及大致版本号）、选了哪个模型、电脑是 macOS 还是 Windows。
3. **Figma 连接方式与账号状态**：说明连的是官方远程 MCP、本地 Figwright 还是只做文字草稿；如果是 Figwright，写明插件面板显示的是 `Connected` 还是 `Waiting`；如果是官方 MCP，写明账号大概的席位类型（Starter / Dev / Full）。
4. **当前使用的 Skill 与工作流版本**：打开实际加载的 `SKILL.md`，看顶部写的版本号（例如 `工作流版本：1.0.3`），同时注明有没有连带更新 `references/`。
5. **卡住的步骤与原文报错**：尽量贴出客户端折叠栏里工具返回的原文报错，或者脱敏后的界面截图；如果是原型和说明问题，附上你发给 Agent 的提示词片段。

## 可直接复制的反馈模板 {#issue-template}

```markdown
### 1. 涉及页面与小节
- 页面链接：例如 https://www.orsonkrennlc.cc.cd/agentic-design/setup/connect-figma/#figwright
- 问题类型：步骤无法复现 / 链接失效 / 客户端界面已变化 / 技能规则疑问

### 2. 使用环境
- 操作系统：macOS / Windows
- 客户端与版本：例如 Google Antigravity / WorkBuddy / Codex / Claude Code
- 使用的模型：例如 Gemini 4 Hydrogen / GPT-6.2 Sol / Claude Sonnet 5.5
- Figma 连接方式：官方远程 MCP / 本地 Figwright（插件版本）/ 仅文字模式
- 加载的技能版本：例如 web-prototype-design 1.0.3

### 3. 复现步骤与预期/实际结果
1. 我执行了哪一步：
2. 本来预期看到什么：
3. 实际发生了什么（可附脱敏后的报错全文或截图）：
```
