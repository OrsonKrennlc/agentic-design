---
title: "常见问题"
path: "/tips/faq/"
section: "tips"
order: 50
description: "遇到安装、Figma 连接和实战验收卡点时，先照着做当下能尝试的操作，再跳到对应章节深入排查。"
anchors:
  - id: "getting-started"
    title: "入门与安装"
  - id: "figma"
    title: "Figma 与连接"
  - id: "workflow"
    title: "实战与流程"
    aliases:
      - "common-failures"
---

# 常见问题

每条问题先列出你现在就能动手试的解决步骤，如果仍未解决，再点后面的章节链接看完整配置说明。

## 入门与安装 {#getting-started}

### 还没接通 Figma，可以先开始试跑吗？

**现在就可以试**：在电脑新建一个空白工作区文件夹，把本手册的练习 PRD 放进去，在任何支持的聊天客户端里让 Agent 先输出文字版的全局规划或交互说明草稿。
**详细步骤**：看[试运行](/setup/try-out/#task)和[练习 PRD](/practice/prepare-materials/#example-prd)。

### 标准 ZIP 和 Flat ZIP 到底该下载哪一个？

**现在按平台选**：用 Claude 网页端/Desktop，或需要自己解压放进 `.agents/skills/`、`.claude/skills/` 目录时，下载**标准 ZIP**；只有在 WorkBuddy 或 TRAE 导入时提示“压缩包根目录缺少 `SKILL.md`”，才改用 **Flat ZIP**。不管选哪一个，都不要删除里面的 `references/` 文件夹。
**详细步骤**：看[安装技能 · 两种压缩包怎么选](/practice/install-skills/#zip-formats)。

### 为什么生成器复制的提示词，发过去后 Agent 说 Skill 版本不对？

**现在这样处理**：到[安装技能 · 下载入口](/practice/install-skills/#downloads)重新下载对应技能包（当前配套版本为 `1.0.3`），把旧文件夹连同 `references/` 一起覆盖替换掉；完成后**必须新开一个对话**，让 Agent 重新读取新版 `SKILL.md` 后再继续。
**详细步骤**：看[安装技能 · 安装后核对与更新](/practice/install-skills/#check-and-update)。

## Figma 与连接 {#figma}

### Agent 能读取画板，为什么一到写回 Figma 就失败或没反应？

**现在依次查三处**：
1. 如果你连的是本地 Dev Mode MCP 桥梁或网页聊天插件（如 ChatGPT 的 Figma 应用），它们不支持往现有 Design 文件写入，换成官方远程 MCP（`https://mcp.figma.com/mcp`）或本地 Figwright。
2. 如果用的是官方远程 MCP，核对你的 Figma 账号在目标文件上是否拥有 **Can edit** 权限及付费 **Full 席位**（Dev 席位只能写个人草稿），以及是否加载了官方 `figma-use` 技能。
3. 如果用的是 Figwright，回到 Figma Desktop 菜单重新点开插件，确认界面显示 `Connected` 且没有切换到了另一个文件标签。

**详细步骤**：先[测试连接](/setup/connect-figma/#test-connection)，再按[试运行的排错表](/setup/try-out/#verify)核对结果。

### 找不到组件库里合适的控件，可以让 Agent 先画个矩形凑数吗？

**现在这样处理**：不要凑数。立刻让 Agent 暂停受影响的位置，列出缺什么组件、影响哪几个画板，先由设计师决定是改用库里现有相近组件，还是由设计师补进 `00 Components` 再继续复用；其余不受影响的页面照常推进。
**详细步骤**：看[第二阶段：制作原型 · 组件引用规则](/practice/prototype/#components)。

### Agent 不小心写错了画板或改到别的页怎么办？

**现在立刻止损**：点客户端的停止生成按钮，打开 Figma 确认实际改动范围；然后打开 Figma 右上角 **Show version history（版本历史）**，对照时间点单独恢复被改乱的画板或回退到开工前版本（如果是多人协作文件，优先手动撤销或只复制未受影响版本，避免直接覆盖同事刚改的内容）。下次开工前，务必在提示词里锁定单一空白 Section 链接。
**详细步骤**：看[准备产品需求文档与参考资料 · 作业区约定](/practice/prepare-materials/#references-and-workspace)。

## 实战与流程 {#workflow}

<a id="common-failures"></a>

### 提示词生成器里为什么复制按钮一直点不了（灰色）？

**现在补齐必填项**：看按钮旁边那一行小字提示。第一阶段（全局规划）必须填齐「完整 PRD」和「组件库链接」；第二阶段（制作原型）还要补齐「这次制作的模块」和「Figma 作业区链接」；第三阶段（说明与审查）必须填「完整 PRD」和「当前原型链接」，并且所有 Figma 链接都必须是以 `https://www.figma.com/design/...` 或 `/file/...` 开头的完整网址。
**打开工具**：[提示词生成器](/toolkit/prompt-builder/)。

### 为什么聊到后面，Agent 开始把没写进 PRD 的内容“编”得很确定？

**现在立即收敛**：一旦发现模型开始猜测规则或忘记早先的禁用要求，不要在几十轮长的老对话里反复纠错。把目前已经确认过的定稿存成工作区里的 Markdown 文件，**新开一个干净的对话窗口**，只贴最新材料和本次要求继续往下跑。做第三阶段审查时尤其如此，必须开新对话再审查。
**详细步骤**：看[Agent中的基本概念 · 上下文](/intro/agent-concepts/#context)和[第三阶段：说明与审查 · 独立对抗性审查](/practice/spec-and-review/#review)。

### PRD 和原型画得不一样，交互说明该以哪个为准？

**现在不要私自改掉任何一边**：保持原型只读，把两边的依据同时记进 `Review Notes`（附上 PRD 条款号、画板节点 ID、触发步骤、预期与现状），在对应 `Interaction` 画板里标红提示冲突，然后交给产品或设计师拍板定稿；定稿后再按决定修改原型或修订 PRD。
**详细步骤**：看[第三阶段：说明与审查 · 示例产出与问题分级](/practice/spec-and-review/#check-output)。
