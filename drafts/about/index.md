---
title: "关于"
path: "/about/"
section: "about"
order: 10
description: "了解「智能体设计手册」的读者定位、覆盖的设计任务、开源仓库入口，以及文章、技能贡献和问题反馈渠道。"
anchors:
  - id: "about-site"
    title: "关于本站"
    aliases:
      - "about-title"
  - id: "about-directory"
    title: "参与和反馈入口"
---

# 关于

## 关于本站 {#about-site}

<a id="about-title"></a>

「智能体设计手册」面向**会用 Figma、刚开始把 Agent 接入日常工作流的产品设计师与交互设计师**。手册不假定读者有编程背景，所有概念都尽量落到具体的页面规划、组件复用、Figma 画板操作和交付核对上。

### 本站覆盖哪些设计任务

- **环境搭建与工具选型**：分清模型、运行框架、Skill 和 MCP 的分工，选定适合自己网络、预算与 Figma 席位的客户端并跑通只读试运行。
- **Web 端与后台原型设计**：从 PRD 全局规划开始，分模块在指定作业区搭出可编辑的页面与状态画面，保持设计系统组件与文字样式的真实引用。
- **交互说明与对抗性审查**：对照 PRD 独立检查原型遗漏和冲突，将规则写入紧贴画板右侧的纯黑 `Interaction` 说明板，并在 `Review Notes` 中留存证据。
- **电视端交互说明扩展**：通过单独维护的 `tvos-interaction-spec` 技能，支持遥控器焦点与六键 `Controls` 文档编写。

### 开源仓库与协议

全站文档源码、配套设计技能（`skills/`）、MCP 配置示例（`examples/mcp/`）与打包校验脚本均托管在 GitHub 开源仓库：

- **仓库主页**：[github.com/OrsonKrennlc/agentic-design](https://github.com/OrsonKrennlc/agentic-design)
- **开源许可**：技能指令与配套工具脚本采用 [Apache-2.0 许可协议](https://github.com/OrsonKrennlc/agentic-design/blob/main/LICENSE) 开放使用。
- **文档发布与维护规范**：见仓库根目录的 [CONTRIBUTING.md](https://github.com/OrsonKrennlc/agentic-design/blob/main/CONTRIBUTING.md)。

## 参与和反馈入口 {#about-directory}

| 页面 | 你可以做什么 | 入口 |
| --- | --- | --- |
| 贡献文章 | 查看文章写作规范、配图与引用要求、可填写模板，以及提交 GitHub PR 的步骤 | [贡献文章](/about/contribute-articles/) |
| 贡献设计技能 | 学习如何界定技能边界，使用最小技能目录与 `SKILL.md` 模板，打包校验后提交 PR | [贡献设计技能](/about/contribute-skills/) |
| 反馈 | 遇到文档错误或步骤无法复现时，按清单附上环境与复现步骤前往 GitHub Issues 提交 | [反馈](/about/feedback/) |
