# Agentic Design Handbook · 网站重构 Roadmap

面向 **UI/UX 交互与产品设计师** 的 Agent 协作手册与技能库站点规划。本次重构彻底按设计师的真实工作动线重组信息架构，把网站定位为「工位旁随时可翻的实战手册 + 工具箱」。

## 1. 信息架构原则

按**用户当前意图**而非技术名词（如 Skill、MCP）划分栏目：

1. **刚接触，想跑通环境** → `/start/`（入门）
2. **手头有 PRD / Figma，要按流程干活** → `/workflows/`（实战工作流）
3. **要设计带 AI / Agent 的产品，需要交互规范** → `/patterns/`（设计模式）
4. **立刻要复制模板、生成提示词、下载技能或排错** → `/toolkit/`（工具箱）

交互与排版原则：
- **两级路径封顶**：顶栏保留 5 个一级入口，所有核心内容控制在 2 次点击内到达。
- **按意图分流，去装饰化**：首页与栏目页不做冗余口号和嵌套卡片，直接用清晰入口和表格承担导航说明。
- **同一业务案例贯穿实战**：`/workflows/` 全部流程共用同一份示例 PRD 与 Figma 示例项目，避免每篇切换陌生上下文。

---

## 2. 站点 Sitemap 全景

```text
/                                   首页（意图分流入口 + 技能速览）
│
├── /start/                         1. 入门（一次性搭建与心智切换）
│   ├── /start/mental-model/        Agent 心智模型（4 个核心概念与权限边界）
│   ├── /start/setup-client/        选择客户端与连接 Figma（只读 vs 可写方案）
│   ├── /start/install-skills/      安装与更新技能包
│   └── /start/first-run/           10 分钟首跑演练（最小闭环实战）
│
├── /workflows/                     2. 实战工作流（按产研阶段推进）
│   ├── /workflows/prepare-assets/  喂料规范：整理 PRD 与 AI 友好的 Figma 文件
│   ├── /workflows/ux-planning/     阶段一：需求拆解与全局 UX 规划
│   ├── /workflows/prototype/       阶段二：基于组件库的原型拼装
│   ├── /workflows/interaction-spec/阶段三：交互说明（Spec）编写与状态补全
│   ├── /workflows/review/          阶段四：对抗性原型审查（独立上下文找漏洞）
│   └── /workflows/author-skills/   进阶：把团队设计规范写成自己的 Skill
│
├── /patterns/                      3. 设计模式（Design for Agent）
│   ├── /patterns/workspace-layout/ 空间架构：画布 + 副驾驶 + 后台任务栏
│   ├── /patterns/human-in-the-loop/可控性：意图澄清、高危确认、中断与回滚
│   └── /patterns/trust-and-errors/ 反馈与兜底：思考过程、长任务进度与幻觉处理
│
├── /toolkit/                       4. 工具箱（工位高频速查）
│   ├── /toolkit/prompt-builder/    提示词生成器（交互式按阶段生成派活指令）
│   ├── /toolkit/skills/            技能包清单与下载（含版本与校验）
│   ├── /toolkit/templates/         标准模板库（派活单、验收清单、空白 SKILL.md）
│   ├── /toolkit/examples/          贯穿示例包（示例 PRD、Figma 结构、MCP 配置）
│   └── /toolkit/troubleshooting/   避坑与急救（边界判断、上下文退化、画布回滚）
│
└── /about/                         5. 关于
    ├── /about/changelog/           文档与技能更新日志
    └── /about/contributing/        贡献规范与反馈
```

---

## 3. 各栏目与页面职责

### 3.1 首页 `/`
- **一句话定位**：面向 UI/UX 交互与产品设计师的 Agent 协作手册与技能库。
- **按场景分流的 3 个直达入口**：
  - 首次上手 → `/start/`（15 分钟搭好环境并首跑）
  - 手头有需求 → `/toolkit/prompt-builder/` 与 `/workflows/`（直接生成派活指令 / 查看流程）
  - 设计 AI 产品 → `/patterns/`（查阅 Agent 交互设计模式）
- **技能快速入口**：列出当前维护的 Skill 列表与直达下载链接。

### 3.2 入门 `/start/`
把「建认知 + 选工具 + 装技能 + 连 Figma + 首次试跑」收拢为一条线性路径：

| 路由 | 页面标题 | 核心内容 | 解决的核心痛点 |
| --- | --- | --- | --- |
| `/start/` | 入门总览 | 15 分钟上车路线图与前后端权限说明 | 不知道从哪一篇开始看 |
| `/start/mental-model/` | Agent 心智模型 | Chatbot vs Workflow vs Agent；Prompt / Skill / MCP / Context 四要素；只读与可写边界 | 把 AI 当聊天框用、分不清技能和连接器 |
| `/start/setup-client/` | 客户端与连接 Figma | 客户端选型表（聊天型 vs 本地开发型）+ Figma 连接方案对比（官方 MCP vs 本地插件） | 不知道选哪个客户端、担心误改正式设计稿 |
| `/start/install-skills/` | 安装与更新技能包 | 一键自动安装指令 + 各平台手动导入步骤 + 包结构区别 | 技能装不上、ZIP 结构选错 |
| `/start/first-run/` | 10 分钟首跑演练 | 用示例 PRD 先跑只读文字草稿，确认理解后再小范围写入空白画布 | 看懂了概念但不敢在实际项目里试 |

### 3.3 实战工作流 `/workflows/`
全站最核心的文档区。每篇统一采用**卡片式工位体例**：`适用时机 → 准备材料 → 参考区/作业区划分 → 指令示例 → 验收标准`。

| 路由 | 页面标题 | 核心内容与方法论 |
| --- | --- | --- |
| `/workflows/` | UI/UX 全链路协作总览 | 人机分工矩阵（设计师管方向、结构、规则与验收；Agent 管拆解、枚举、拼装与对照）。 |
| `/workflows/prepare-assets/` | 喂料规范：PRD 与 Figma 整理 | PRD Markdown 化、区分已定稿规则与待定项；Figma 组件命名、Variables、Auto Layout；用 Section 隔离「只读参考区」与「可写作业区」，通过 `Copy link to selection` 精准定位。 |
| `/workflows/ux-planning/` | 阶段一：需求拆解与全局 UX 规划 | 通读长 PRD 输出页面清单、信息架构与异常分支表。核心原则：**先拍板文本版规划，再动手画图。** |
| `/workflows/prototype/` | 阶段二：基于组件库的原型拼装 | 强制调用现有 Design System 组件搭建表单、列表、筛选、弹窗与多状态画板，禁止脱离组件库手搓散装矩形。 |
| `/workflows/interaction-spec/` | 阶段三：交互说明与状态补全 | 自动识别画板状态，补全校验、空态、报错、权限与多端焦点逻辑。核心原则：**禁止脑补需求，未定规则集中列为待确认问题。** |
| `/workflows/review/` | 阶段四：对抗性原型审查 | **新开独立对话**扮演 QA/PM，拿 PRD 逐条对照原型找遗漏与逻辑冲突，输出带节点链接证据的问题清单。 |
| `/workflows/author-skills/` | 进阶：编写团队专属 Skill | 从日常评审与交互规范中提炼 `SKILL.md`（触发边界、执行步骤、禁止事项与交付结构），把个人经验沉淀为团队资产。 |

### 3.4 设计模式 `/patterns/`
面向正在设计 AI / Agent 产品的 UI/UX 设计师，统一采用 `问题场景 → 推荐模式 → 反例对比 → 交互细节` 体例：

| 路由 | 页面标题 | 核心内容 |
| --- | --- | --- |
| `/patterns/` | Agent 时代界面范式总览 | 从纯 GUI 点选向「LUI + GUI 混合态」演进的核心设计原则。 |
| `/patterns/workspace-layout/` | 混合态空间布局 | **画布（Canvas）+ 副驾驶（Copilot）+ 后台任务栏（Background）** 的视口分配、焦点切换与联动关系。 |
| `/patterns/human-in-the-loop/` | 可控性与人机卡点 | 何时直接执行 vs 何时反问澄清；高危写入二次确认；执行中途打断、局部重写与版本回滚。 |
| `/patterns/trust-and-errors/` | 过程反馈与信任校准 | 思考过程与工具调用的折叠表达、长任务异步进度反馈、幻觉与失败时的降级引导文案。 |

### 3.5 工具箱 `/toolkit/`
面向高频复用的老用户，集中放置交互工具、可下载资产与排错手册：

| 路由 | 页面标题 | 核心内容 |
| --- | --- | --- |
| `/toolkit/` | 工具箱总览 | 常用工具、下载包与速查卡入口索引。 |
| `/toolkit/prompt-builder/` | 提示词生成器 | 填一次 PRD 与 Figma 组件库信息，按「规划 / 制作 / 说明与审查」阶段生成可复制的派活文本。 |
| `/toolkit/skills/` | 技能包清单与下载 | 全部开源技能的适用范围、核心交付物、ZIP / Flat ZIP 下载与校验信息。 |
| `/toolkit/templates/` | 标准模板库 | 可直接复制的纯文本模板：三阶段派活单、交付验收五步清单、`SKILL.md` 空白骨架。 |
| `/toolkit/examples/` | 贯穿实战示例包 | 贯穿 `/workflows/` 的示例 PRD、Figma 文件结构规范与 MCP 配置示例片段。 |
| `/toolkit/troubleshooting/` | 避坑与翻车急救 | 任务 ROI 判断（何时不该用 Agent）、上下文太长遗忘规矩、文本裁切重叠排查、Version History 回滚与数据脱敏红线。 |

### 3.6 关于 `/about/`

| 路由 | 页面标题 | 核心内容 |
| --- | --- | --- |
| `/about/` | 关于本站 | 编写理念、适用设计师范围、开源许可（Apache-2.0）与仓库入口。 |
| `/about/changelog/` | 更新日志 | 教程结构、技能包版本与平台适配记录。 |
| `/about/contributing/` | 参与贡献 | 提交新 Skill、补充设计模式案例与文档纠错流程。 |

---

## 4. 四类典型用户动线验证

- **新手 UI/UX 设计师（首次访问）**：`/` → `/start/` → `/start/setup-client/` → `/start/install-skills/` → `/start/first-run/`
- **一线产品设计师（日常做需求）**：`/` → `/toolkit/prompt-builder/` 生成派活指令 → `/workflows/interaction-spec/` 或 `/workflows/review/` 对照验收
- **设计主管 / Design Ops（推团队落地）**：`/workflows/prepare-assets/`（对齐组件规范）→ `/workflows/author-skills/`（封装团队规范）→ `/toolkit/templates/`
- **AI 产品交互设计师（设计 Agent 功能）**：`/` → `/patterns/` → 查阅布局、人机卡点与异常兜底模式

---

## 5. 文档编写体例与配图规范

为保证全站读感一致，各栏目遵循对应模板：
- **入门类页面（`/start/`）**：任务导向，按步骤编号，不展开底层技术原理，所有操作给明确成功标志。
- **实战类页面（`/workflows/`）**：统一使用「Before/After 对比图 + 准备材料 + 隔离边界 + 派活模板 + 验收 5 项」结构；画布操作案例必须配真实 Figma 截图与红框标注。
- **模式类页面（`/patterns/`）**：采用「正例 / 反例」对照，聚焦状态转换、操作边界和异常处理。
- **工具类页面（`/toolkit/`）**：短平快，优先提供可复制代码块、表格和一键操作入口。

---

## 6. 分阶段重构计划

| 阶段 | 核心目标 | 交付物 |
| --- | --- | --- |
| **Phase 0 · 示例与模板基线** | 准备贯穿全书的单一示例项目与模板骨架 | 定稿示例 PRD、Figma 示例结构规范、各栏目页面写作模板 |
| **Phase 1 · 首页与入门上线** | 搭通新导航结构与新手闭环 | 首页、`/start/*` 4 篇核心文档、`/toolkit/skills/` 与 `/toolkit/troubleshooting/` |
| **Phase 2 · 工作流核心区编写** | 完成 UI/UX 设计师最常用的实战文档 | `/workflows/*` 全 6 篇文档 + `/toolkit/templates/` + `/toolkit/examples/` + 提示词生成器对齐 |
| **Phase 3 · 设计模式库补全** | 建立面向 AI 产品设计的差异化内容壁垒 | `/patterns/*` 全 3 篇交互模式文档（配正反例线框图） |
| **Phase 4 · 链接校验与发布** | 清理旧路径映射、核对站内链接与可访问性 | 全站路由与锚点检查、旧路径重定向/兼容确认、正式发布 |
