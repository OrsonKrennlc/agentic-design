---
title: "贡献文章"
path: "/about/contribute-articles/"
section: "about"
order: 20
description: "了解如何在 GitHub 仓库提交文章变更请求，以及新建教程时的目录规范、配图要求与可填写模板。"
anchors:
  - id: "pull-request"
    title: "在 GitHub 仓库提交变更请求"
  - id: "writing-template"
    title: "写作规范与模板"
    aliases:
      - "website-release"
---

# 贡献文章

如果你在真实项目里摸索出了一套好用的 Agent 协作技巧，或者发现某篇教程缺少某个客户端的最新截图和步骤，可以直接向开源仓库提交文章新增或修改请求。

## 在 GitHub 仓库提交变更请求 {#pull-request}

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
   - 本次**新增或修改的页面路径**（例如 `/tips/use-sketches/`）及影响范围；
   - 如果涉及模型价格、套餐限制或客户端入口变动，注明**官方文档来源与核对日期**；
   - 说明你本地已跑过哪些检查（如 `npm run check`、`npm run build`、手机和桌面预览）。

## 写作规范与模板 {#writing-template}

<a id="website-release"></a>

### 正文、配图与引用要求

1. **直接写操作、原因和结果**：面向会用 Figma、刚开始用 Agent 的设计师写作。保留 `Agent`、`Figma`、`MCP`、`Skill` 等必要术语，把操作步骤、触发条件和能看到的预期结果写实，不堆空泛概念。
2. **事实与脱敏底线**：涉及模型能力、付费套餐或第三方工具限制时，必须核对官方页面并写明核对日期。所有举例用的 PRD、Figma 链接与截图不得包含未公开产品名称、真实客户数据或私人文件节点 ID。
3. **配图与组件规范**：
   - 配图放在本篇文章同级的 `images/` 目录下，使用 PNG 格式，在正文中配合清晰的替代文本（`alt`）说明图意，不要放纯装饰图。
   - 表格使用标准对照表，提示词和命令使用代码块，避免在正文中用大段加粗标签充当排版。

### Markdown 文章模板

```markdown
---
title: "文章标题（简明直接，2-12字）"
path: "/tips/article-slug/"
section: "tips"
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
