---
title: "准备产品需求文档与参考资料"
path: "/practice/prepare-materials/"
section: "practice"
order: 40
description: "获取「团队设计资产借用台」练习 PRD，按搭建规格准备 Figma 组件库与作业区，并完成脱敏核对。"
anchors:
  - id: "requirements"
    title: "把需求整理成 Agent 能读懂的 PRD"
    aliases:
      - "gather-inputs"
  - id: "example-prd"
    title: "本案例练习 PRD：团队设计资产借用台"
  - id: "references-and-workspace"
    title: "Figma 练习材料搭建规格与作业区约定"
    aliases:
      - "readonly-vs-writable"
      - "figma-readiness"
  - id: "check-materials"
    title: "脱敏与开工前核对清单"
    aliases:
      - "copy-and-sanitize"
---

# 准备产品需求文档与参考资料

Agent 画偏或者漏状态，常见原因有两个：交给它的 PRD 太口语化，或者 Figma 里没有分清哪里能看、哪里能改。这一步把三样东西备齐：清晰的需求文档、可引用的组件库和参考页，以及一个干净的可写作业区。

## 把需求整理成 Agent 能读懂的 PRD {#requirements}

<a id="gather-inputs"></a>

不要直接把零散的聊天记录截图丢给 Agent。开工前花十分钟把已确认的决定放进一个 Markdown（`.md`）文件里，重点补齐聊天里最容易含糊的三处：

| 容易含糊的写法 | 改写后的清晰要求 |
| --- | --- |
| “列表支持搜索和状态筛选” | 写清搜哪些字段（单号、设备名、申请人）、何时触发（点「搜索」或按 Enter）、是否去空格，以及筛选与搜索同时生效还是互斥。 |
| 只写主流程，没写边界和空态 | 写清「无任何申请」与「筛选无结果」各自显示什么提示文案、提供什么恢复按钮；写清校验报错在哪里显示、弹窗或抽屉关不关闭。 |
| 只说“同步更新状态”，没写范围 | 写明「批准借出」后列表计数减 1，且「资产台账」中对应资产从「可借用」变为「已借出」；明确列出“本次不做”的功能边界。 |

## 本案例练习 PRD：团队设计资产借用台 {#example-prd}

下载 <a href="./asset-lending-prd.md" download>asset-lending-prd.md</a>，放进工作区的 `prd/` 目录。三阶段教程共用这份虚构案例的页面名称、单号和业务规则。

- **两个模块**：模块 A「资产台账」（作为已定稿只读参考），模块 B「借用审批」（本轮从规划做到审查的目标模块）。
- **资产状态**：`可借用`、`已借出`、`维护中`。
- **申请状态**：`待审批`、`已借出`、`已归还`、`已驳回`。
- **初始测试数据**：5 条资产（`AST-01` 至 `AST-05`），5 条申请（`REQ-204` 至 `REQ-200`，其中待审批 `2`、已借出 `1`、已归还 `1`、已驳回 `1`）。
- **关键交互规则**：
  - 从「资产台账」点某设备「查看申请」跳转到「借用审批」时，搜索框自动填入该设备编号，状态标签切为「全部」；从左侧导航直接进入「借用审批」时，默认选中「待审批」且搜索框为空。
  - 点击列表「审批」从右侧滑出 `480 px` 审批详情抽屉（保留并压暗左侧列表）。
  - 点击「驳回」展开必填原因输入框（`1~100` 字），为空点「确认驳回」时下方标红报错“请输入驳回原因”且抽屉不关闭；批准成功后关闭抽屉、toast“已批准借出”、对应资产变为`已借出`。
  - 筛选无结果时提示“没有符合条件的申请”并提供「清空条件」按钮。

## Figma 练习材料搭建规格与作业区约定 {#references-and-workspace}

<a id="readonly-vs-writable"></a>
<a id="figma-readiness"></a>

> 说明：公开文档仓库目前只提供本地 PRD 与搭建规格，不附带公开在线的 Figma 练习文件节点链接。请按下面规格在自己的 Figma 草稿箱新建一个练习文件（例如命名为 `Asset-Lending-Practice`），所有链接均使用你新建后实际复制出的 URL。

![「团队设计资产借用台」练习文件画布分区示意图](./images/practice-canvas-zones.png)

### 1. 文件页面结构与只读 / 可写划分

在新建的 `Asset-Lending-Practice` 文件中建三个 Page，分工如下：

| Page 名称 | 读写属性 | 里面放什么 |
| --- | --- | --- |
| `00 Components` | **只读**（Agent 只能读取和创建实例，不能改主组件） | 本项目基础控件组件集与文字样式、语义颜色变量 |
| `01 Reference` | **只读**（仅供学习布局与说明写法） | 1 张已定稿的「资产台账」列表画板（`1440 × 900`）和 1 块紧贴其右侧的 `1200 × 900` 纯黑 `Interaction` 参考板 |
| `02 Workspace` | **可写作业区**（建一个空白 Section 命名为 `借用审批`） | 空白区域。第二阶段生成的原型页和第三阶段写完的 `Interaction` 都在这个 Section 内；独立审查的 `Review Notes` 放在同 Page 但位于 `借用审批` Section 之外 |

### 2. `00 Components` 最小组件搭建规格

按下面清单在 `00 Components` 创建对应组件（开启 Auto Layout，文字图层引用建好的本地 Text Styles，颜色绑定 Variables）：

| 组件名称 | 变体或状态 | 关键视觉与尺寸参考 |
| --- | --- | --- |
| `Button / Primary`、`Button / Secondary`、`Button / Danger` | `Default`、`Hover`、`Disabled` | 高度 `32 px`，水平内边距 `14 px`，圆角 `6 px` |
| `Input / Search`、`Input / Textarea` | `Default`、`Focus`、`Error` | 边框 `1 px`，报错态边框 `#DC2626` 且下方预留报错文字占位 |
| `Tag / Status` | `Pending`（黄）、`Approved`（蓝）、`Done`（绿）、`Rejected`（红） | 胶囊圆角 `999 px`，内边距 `2 px 10 px` |
| `Filter / Tab` | `Active`、`Default` | 带右侧计数徽标插槽，如 `待审批 2` |
| `Drawer / Detail` | 右侧滑出容器 | 宽 `480 px`，高 `900 px`，含头部标题/关闭按钮、内容区、底部操作栏 |
| `Table / Row` | 标准行、`Hover` | 行高 `48 px`，含单号、设备名、申请人、时段、状态标签和操作文字链 |

### 3. `01 Reference` 定稿样例与 `Copy link to selection`

1. 在 `01 Reference` 画一张 `1440 × 900` 的桌面框架，左侧固定 `200 px` 深色导航栏（「资产台账」「借用审批」），右侧主区放资产筛选栏与 5 行表格（`AST-01` 到 `AST-05`）。紧贴其右侧放一块 `1200 × 900`、背景 `#000000` 的 `Interaction` 参考板，里面写一段 `Entry` 和 `Function & Interaction` 示例。
2. 分别右键选中以下三个目标，点击 **Copy link to selection**，记到工作区笔记里备用（这就是你在[提示词生成器](/toolkit/prompt-builder/)要填的链接）：
   - 组件库链接：`00 Components` 页面的选中节点链接
   - 参考样式链接：`01 Reference` 里「资产台账」画板及参考说明板的链接
   - 作业区链接：`02 Workspace` 里空白 Section `借用审批` 的链接

如果想知道怎样复制链接才不会多选中外层容器，看[复制所选内容的链接](/tips/#copy-selection-link)。

## 脱敏与开工前核对清单 {#check-materials}

<a id="copy-and-sanitize"></a>

把真实业务需求拿来做练习或进正式工作流前，先在工作副本里把真实客户名称、手机号、内部系统域名和账号凭证替换成虚构数据。材料准备完，对照下面五项打钩再进第一阶段：

1. PRD 已存为独立 Markdown 文件放进工作区 `prd/`，明确写清本次范围、状态值和测试数据。
2. `00 Components` 里的组件名清楚易懂，文字图层绑定了文字样式（不要全用散装未绑定样式的文本框）。
3. `01 Reference` 的定稿样例链接和 `02 Workspace / 借用审批` 的空白 Section 链接，在浏览器或客户端里分别能打开并跳到准确位置。
4. 只读区与可写区已在画布命名上明确区分。
5. 发给 Agent 的所有文档和画布里不包含真实客户数据或私人凭证。

材料备齐后，进入[第一阶段：全局规划](/practice/plan/)。
