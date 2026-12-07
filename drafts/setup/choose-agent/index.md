---
title: "选择 Agent"
path: "/setup/choose-agent/"
section: "setup"
order: 20
description: "比较客户端的付费与免费方案，核对文件访问、Figma 工具连接和调用额度后再做选择。"
anchors:
  - id: "paid"
    title: "付费方案"
  - id: "free"
    title: "免费方案"
---

# 选择 Agent

挑选客户端前先看两件事：你手头能用的**预算与账号权限**，以及**要不要让 Agent 直接读写 Figma 画布**。以下套餐和额度信息均核对于 **2026 年 12 月 7 日**。

## 付费方案 {#paid}

买订阅套餐时，重点核对三项：能不能连本地工作区和 MCP、包含哪些模型、额度按小时刷新还是按月消耗。同时别忘了检查 **Figma 账号本身的席位**，因为官方远程 MCP 的调用次数和写回权限受 Figma 套餐限制，跟 AI 客户端分开计算。

### 主流客户端付费档位对比

| 客户端 | 主要付费档位（官方标价） | 包含能力与核心差异 | 官方来源 |
| --- | --- | --- | --- |
| ChatGPT / Codex | Go $8/月；Plus $20/月；Pro $100 / $200 / $500/月；Team $25/人/月（年付 $20） | Plus 起完整包含 Codex 桌面/CLI/网页、高阶模型（GPT-6.2 Sol/Astra 需支持的 Work 与套餐）；Pro 含更高额度及 Ultrafast 模式 | [ChatGPT 定价](https://chatgpt.com/pricing/) · [Codex 套餐说明](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) |
| Claude / Claude Code | Pro $20/月（年付 $17/月）；Max $100/月；Ultra $200/月；Team 标准 $25/人/月（年付 $20） | Pro 起才包含 **Claude Code**、Skills 上传与更高模型额度（Free 不含 Claude Code）；Max 与 Ultra 分别含约 5 倍、10 倍周用量及对应 API 额度 | [Claude 套餐说明](https://support.claude.com/en/articles/11049762-choose-a-claude-plan) · [Claude Code 套餐](https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan) |
| Google Antigravity | Google AI Pro $19.99/月；Ultra 5x $99.99/月；Ultra 20x $199.99/月 | Pro 起每 5 小时刷新额度，开放 Gemini 4 Neon / Carbon、Orchestrator 多模型编排和配套 Claude 模型；支持自定义本地 MCP | [Antigravity 模型文档](https://antigravity.google/docs/models) · [Antigravity 下载](https://antigravity.google/download) |
| Cursor | Plus $8/月；Premium $30/月；Super $100/月；Ultra $200/月 | Plus 仅包含 Cursor 自有模型的周额度；**Premium 起**才能调用 Cloud Agents 和按列表价使用 GPT、Claude、Gemini 等第三方模型 | [Cursor 套餐说明](https://cursor.com/docs/account/pricing/legacy-cursor-plans) |
| TRAE 中国版 | Pro $20/月（年付 $200）；Pro+ $60/月；Ultra $200/月 | 解锁自由切换内置模型，含对应月度 token 额度；支持 BYOK 自接外部 API 密钥和本地 MCP | [TRAE 计费说明](https://docs.trae.cn/ide_plans-and-billing) |
| WorkBuddy 中国版 | 个人 Pro $10/月（年付 $96）；Team $40/人/月；另有按次加油包 | Pro 每月含 2,000 积分（1,000 基础 + 1,000 赠送）、最多 15 个并发任务与完整模型路由；支持自定义连接器 | [WorkBuddy 定价](https://www.workbuddy.cn/pricing/) |

### 容易卡住的 Figma 席位门槛

哪怕你买了 AI 客户端最高档的付费套餐，用 **Figma 官方远程 MCP** 时，调用次数和写回权限依然受文件所在团队的 Figma 方案限制（核对于 2026 年 12 月 7 日，[Figma MCP 限额说明](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/)）：

| Figma 席位与方案 | 读数据调用限额 | 能否用 `use_figma` 写回设计稿 |
| --- | --- | --- |
| Starter 免费版 / View 访客席位 | 每月最多 20 次工具调用 | 不能写入团队正式文件 |
| Professional / Education（Dev 席位） | 每天最多 200 次（每分钟 10 次） | Dev 席位仅能在个人草稿（Drafts）写回，团队文件需 Full 席位与可编辑权限 |
| Professional / Education（Full 席位） | 每天最多 200 次（每分钟 10 次） | 对拥有编辑权限（Can edit）的文件可写回 |
| Organization / Enterprise（Full / Dev） | Org 每天 200 次（15 次/分）；Enterprise 每天 600 次（20 次/分） | 需 Full 席位与文件编辑权限 |

如果你没有 Figma 付费席位，只是想免费跑通整套本地读写画布的练习流程，可以直接采用开源的 **Figwright**（跑在 Figma 桌面端开发插件里，不受官方远程 MCP 次数表限制，只需对目标文件有编辑权限）。

## 免费方案 {#free}

刚开始评估流程、还没打算付费时，下面几个免费入口已经足够完成[试运行](/setup/try-out/)和文字版实战：

1. **Google Antigravity 免费档**：提供完整的桌面应用与自定义 MCP 能力，默认运行 **Gemini 4 Hydrogen**（按周刷新基础额度）。搭配本地 Figwright，能在不花钱的情况下完成「读 PRD → 建原型 → 写说明」全流程。
2. **WorkBuddy 中国版 / TRAE 中国版免费档**：中国大陆网络可直接登录。WorkBuddy 免费版每月提供 100 基础积分且支持图形化添加本地连接器；TRAE 免费版默认使用 Auto 模式并含基础月度额度。用来跑完一次读取画板、整理文字交互说明或配合 Figwright 试跑小画板足够。
3. **ChatGPT / Codex Free & Go**：Free 和 Go 档包含本地 Codex 的基础额度，适合拿脱敏 PRD 片段跑纯文字交互草稿或用 ChatGPT 内置 Figma 应用生成 FigJam 流程图；如果要在 Codex 里稳定用 GPT-6.2 Sol/Astra 跑完整三阶段，仍需升级到支持的付费套餐。
4. **Claude Free**：适合用网页或桌面端上传文档、调试文字版规范和审查报告；但 Free 档**不包含 Claude Code**，且对 Skills 上传和连续多轮对话额度限制较紧。

选定一个顺手的客户端后，先不要急着连 Figma，下一步进入[配置 Agent 应用](/setup/configure-agent/)，把目录、权限和沙箱边界划清。
