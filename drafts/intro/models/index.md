---
title: "大模型列表"
path: "/intro/models/"
section: "intro"
order: 40
description: "对照常用模型适合的设计阶段、可调用客户端和 API 定价。"
---

# 大模型列表

表中资料核对日期为 **2026 年 12 月 7 日**。API 单价按每百万 token 计算，未计入缓存折扣。客户端用量按各自的套餐规则计算。

## 常用大模型能力与客户端入口对照

<div class="navy-table-wrap" tabindex="0" role="region" aria-label="大模型对照表">
<table class="navy-table">
  <thead>
    <tr>
      <th scope="col">模型</th>
      <th scope="col">适合的设计阶段</th>
      <th scope="col">可调用客户端</th>
      <th scope="col">API 定价</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">GPT-6.2 Astra</th>
      <td>复杂全局规划、跨模块规则排查</td>
      <td>
        <ul>
          <li>ChatGPT Work</li>
          <li>Codex 桌面端 / CLI（支持的套餐）</li>
        </ul>
      </td>
      <td><a href="https://openai.com/api/pricing/">输入 $8 / 输出 $40</a><br>超 272K 输入单价上调</td>
    </tr>
    <tr>
      <th scope="row">GPT-6.2 Sol</th>
      <td>常规原型搭建、补齐组件状态、撰写交互说明</td>
      <td>
        <ul>
          <li>ChatGPT Work</li>
          <li>Codex 桌面端 / CLI（支持的付费套餐）</li>
        </ul>
      </td>
      <td><a href="https://developers.openai.com/api/docs/models/gpt-6.2-sol">输入 $2 / 输出 $10</a></td>
    </tr>
    <tr>
      <th scope="row">Claude Opus 5.5</th>
      <td>原型审查、跨文件修订、撰写复杂交互说明</td>
      <td>
        <ul>
          <li>Claude 网页端 / 桌面端</li>
          <li>Claude Code（支持的付费套餐）</li>
          <li>Google Antigravity（按套餐开放）</li>
        </ul>
      </td>
      <td><a href="https://www.anthropic.com/pricing">输入 $4 / 输出 $20</a><br>Fast 模式翻倍</td>
    </tr>
    <tr>
      <th scope="row">Claude Sonnet 5.5</th>
      <td>搭建页面骨架、整理控件属性、撰写常规说明</td>
      <td>
        <ul>
          <li>Claude 网页端 / 桌面端</li>
          <li>Claude Code</li>
          <li>Cursor（Premium 起）</li>
        </ul>
      </td>
      <td><a href="https://www.anthropic.com/pricing">输入 $2 / 输出 $10</a></td>
    </tr>
    <tr>
      <th scope="row">Gemini 4 Neon</th>
      <td>综合长 PRD、草图与参考稿做全局规划</td>
      <td>
        <ul>
          <li>Google Antigravity（Pro / Ultra 或企业权限）</li>
          <li>Google AI Studio</li>
        </ul>
      </td>
      <td><a href="https://ai.google.dev/gemini-api/docs/pricing">输入 $3 / 输出 $15</a><br>输出含思考 token</td>
    </tr>
    <tr>
      <th scope="row">Gemini 4 Hydrogen</th>
      <td>快速搭建原型骨架、高频局部修改</td>
      <td>
        <ul>
          <li>Google Antigravity（含免费档）</li>
          <li>Google AI Studio（含免费层）</li>
        </ul>
      </td>
      <td><a href="https://ai.google.dev/gemini-api/docs/pricing">输入 $1.50 / 输出 $7.50</a></td>
    </tr>
    <tr>
      <th scope="row">DeepSeek V4.1 Flash</th>
      <td>拆解中文 PRD、整理状态表、反复试跑</td>
      <td>
        <ul>
          <li>DeepSeek 网页端</li>
          <li>Claude Code（自接 API）</li>
          <li>TRAE（自接 API）</li>
          <li>WorkBuddy（自接 API）</li>
        </ul>
      </td>
      <td><a href="https://api-docs.deepseek.com/quick_start/pricing/">闲时输入 $0.15 / 输出 $0.60<br>忙时输入 $0.30 / 输出 $1.20</a></td>
    </tr>
    <tr>
      <th scope="row">Step 5</th>
      <td>从录屏整理状态、探索交互原型布局</td>
      <td>
        <ul>
          <li>支持自定义模型的客户端</li>
        </ul>
      </td>
      <td><a href="https://platform.stepfun.ai/docs/en/guides/pricing/details">输入 $1 / 输出 $2.70</a></td>
    </tr>
    <tr>
      <th scope="row">MiniMax M4</th>
      <td>多步骤原型制作、反复调整交互细节</td>
      <td>
        <ul>
          <li>支持自定义兼容 API 的客户端</li>
        </ul>
      </td>
      <td><a href="https://platform.minimax.io/docs/pricing/overview">输入 $0.80 / 输出 $3.10</a></td>
    </tr>
  </tbody>
</table>
</div>

## 选型时容易忽视的三件事

1. **同一模型在不同客户端表现不同**。能否直接读写 Figma、能不能把长 PRD 放进工作区持久引用，取决于客户端开放的工具和上下文预算。比如接入仅支持文本的对话界面后，即使模型支持识图，也无法直接打开本地截图。
2. **思考模式会直接吃掉输出额度**。支持多档推理的模型（如 Gemini 4 系列、Step 5、MiniMax M4 或开启加速档的 GPT/Claude），会把内部推理过程计入输出 token 或扣减更高倍率的套餐额度。平时查一个按钮文案或改一处间距时，没必要一直开最高推理档。
3. **用同一份脱敏练习稿实测比看榜单准**。决定长期买哪家套餐前，拿同一份需求片段、同一套组件库，在你想用的客户端里分别跑一轮第一阶段规划和第三阶段审查，看看哪个模型漏的状态少、改的轮次少，再决定充哪一档。

选好大致中意的模型阵营后，去[Agent 列表](/intro/agents/)看具体该装哪个客户端。
