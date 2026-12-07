---
title: "大模型列表"
path: "/intro/models/"
section: "intro"
order: 40
description: "按文本规划、图片理解、工具调用和定价整理当前主流模型，并注明各自依赖的客户端与套餐入口。"
---

# 大模型列表

选模型时不要只看跑分。对设计师来说，真正影响能不能交差的只有四项：能不能准确理解长 PRD 里的逻辑边界、能不能看懂界面截图和手绘草图、多轮工具调用稳不稳，以及通过哪一个客户端和套餐能用上它。

以下型号、能力边界与官方 API 单价均核对于 **2026 年 12 月 7 日**。表格中的 API 价格仅反映直接调用模型 API 的按量计费标准（单位为每百万 token，顺序为输入 / 输出，未计入缓存折扣）；你在桌面客户端或网页端使用时，实际消耗往往受所属订阅套餐的额度、思考深度挡位和加速倍率影响。

## 常用大模型能力与客户端入口对照

| 模型 | 文本与长上下文 | 图片 / 多模态理解 | 工具调用与适合的设计阶段 | 可通过哪些客户端或平台使用 | 官方参考来源 |
| --- | --- | --- | --- | --- | --- |
| GPT-6.2 Astra | 长文档与跨模块逻辑推演极强；标准 API 输入 $8 / 输出 $40（超 272K 输入单价上调） | 支持视觉输入，适合对照参考稿分析布局与视觉方向 | 复杂全局规划、多规则冲突排查；Ultrafast 加速模式消耗额度更快 | ChatGPT Work、Codex 桌面/CLI（需 Plus / Pro / Enterprise / Edu 等支持套餐，普通 Free/Go 聊天页默认不含）、OpenAI API | [OpenAI API 定价](https://openai.com/api/pricing/) · [ChatGPT 套餐说明](https://chatgpt.com/pricing/) |
| GPT-6.2 Sol | 日常需求拆解、规则整理很稳；API 输入 $2 / 输出 $10（Astra 的四分之一） | 支持视觉输入 | 常规原型搭建、按组件库补状态、写交互说明的主力选择 | ChatGPT Work、Codex 桌面/CLI（支持的付费套餐）、OpenAI API | [GPT-6.2 Sol 文档](https://developers.openai.com/api/docs/models/gpt-6.2-sol) |
| Claude Opus 5.5 | 擅长长链条指令遵循与严格按依据核对；API 输入 $4 / 输出 $20（Fast 模式翻倍） | 支持识图，适合对照界面截图做细致评审 | 跨文件改动、原型对抗性审查和复杂交互说明；在复杂文案与排版细节上较稳 | Claude 网页/桌面（受套餐额度限制）、Claude Code（Pro/Max/Ultra/Team 等）、Google Antigravity（按对应套餐开放）、Anthropic API | [Claude 套餐说明](https://support.claude.com/en/articles/11049762-choose-a-claude-plan) · [Claude API 定价](https://www.anthropic.com/pricing) |
| Claude Sonnet 5.5 | 速度与理解力均衡；API 输入 $2 / 输出 $10 | 支持识图与界面截图核对 | 日常页面骨架搭建、批量整理控件属性和写常规说明文档 | Claude 网页/桌面（含免费与付费档，用量按周期刷新）、Claude Code、Cursor（Premium 起按列表价或额度）、Anthropic API | [Claude Sonnet 文档](https://www.anthropic.com/claude) |
| Gemini 4 Neon | 1M（1,048,576）token 上下文，支持多档思考深度；API 输入 $3 / 输出 $15（含思考 token） | 原生多模态，适合同时塞进多张参考截图、草图和长 PRD | 跨多份材料做全局规划，或在 Antigravity 中担任规划者（Planner） | Google Antigravity（需 Google AI Pro / Ultra 或企业权限）、Gemini API 付费层 / Google AI Studio | [Gemini 4 Neon 公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) · [Antigravity 模型说明](https://antigravity.google/docs/models) |
| Gemini 4 Hydrogen | 1M 上下文，高吞吐低延迟；API 输入 $1.50 / 输出 $7.50 | 原生支持图片与视频输入 | 快速搭骨架、执行高频局部修改；唯一在 Google AI Studio 与 Antigravity 免费档可用的 Gemini 4 型号 | Google Antigravity（免费档可用）、Google AI Studio（含免费层）、Gemini API | [Gemini 4 Hydrogen 公告](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) · [Gemini API 定价](https://ai.google.dev/gemini-api/docs/pricing) |
| DeepSeek V4.1 Flash | 1M 上下文，最高 384K 输出；API 闲时 $0.15 / $0.60，忙时 $0.30 / $1.20 | 原生支持开源视觉理解 | 批量拆解中文 PRD、列出状态表、低成本反复试跑；正式画布排版建议配合清晰参考稿 | DeepSeek 官网/API（`deepseek-flash`）、可自接兼容 API 的客户端（如 Claude Code、TRAE、WorkBuddy） | [DeepSeek 定价文档](https://api-docs.deepseek.com/quick_start/pricing/) · [DeepSeek V4.1 更新](https://api-docs.deepseek.com/news/news261017/) |
| Step 5 | 适合多模态理解与界面规则拆解；API 输入 $1 / 输出 $2.70 | 支持文本、图片和视频输入，适合从操作录屏整理状态清单 | 录屏转状态、探索交互布局原型；开启高推理档时需留意思考过程消耗的输出额度 | 阶跃星辰开放平台 API、支持自定义模型的客户端 | [Step 5 模型文档](https://platform.stepfun.ai/docs/en/guides/models/step-5) · [StepFun 定价](https://platform.stepfun.ai/docs/en/guides/pricing/details) |
| MiniMax M4 | 1M 上下文，默认开启推理自检；API 输入 $0.80 / 输出 $3.10 | 原生支持图文和长视频上下文 | 长资料多步执行与交互原型反复修调；刚发布时部分第三方客户端接入节奏不同，需确认列表 | MiniMax 开放平台 API（`MiniMax-M4`）、支持自定义兼容接口的客户端 | [MiniMax M4 介绍](https://www.minimax.cn/blog/m4) · [MiniMax 定价总览](https://platform.minimax.io/docs/pricing/overview) |

## 选型时容易忽视的三件事

1. **同一模型在不同客户端表现不同**。模型能力虽然在表格里固定，但能否直接读写 Figma、能不能把长 PRD 放进工作区持久引用，取决于客户端（运行框架）开放了多少工具和上下文预算。比如 DeepSeek V4.1 Flash 自己看得到图，但如果你接进了一个只开启纯文本对话的网页框，它依然读不到本地文件。
2. **思考模式会直接吃掉输出额度**。支持多档推理的模型（如 Gemini 4 系列、Step 5、MiniMax M4 或开启加速档的 GPT/Claude），会把内部推理过程计入输出 token 或扣减更高倍率的套餐额度。平时查一个按钮文案或改一处间距时，没必要一直开最高推理档。
3. **用同一份脱敏练习稿实测比看榜单准**。决定长期买哪家套餐前，拿同一份需求片段、同一套组件库，在你想用的客户端里分别跑一轮第一阶段规划和第三阶段审查，看看哪个模型漏的状态少、改的轮次少，再决定充哪一档。

选好大致中意的模型阵营后，去[Agent列表](/intro/agents/)看具体该装哪个客户端。
