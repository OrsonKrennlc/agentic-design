---
title: "Agent 列表"
path: "/intro/agents/"
section: "intro"
order: 50
description: "对照主流 Agent 客户端的支持平台、模型和 Figma 连接方式。"
---

# Agent 列表

表中资料核对日期为 **2026 年 12 月 7 日**。部分模型和连接能力随套餐及地区变化，套餐与额度见[选择 Agent](/setup/choose-agent/)。

## 主流 Agent 客户端对照表

<div class="navy-table-wrap" tabindex="0" role="region" aria-label="Agent 客户端对照表">
<table class="navy-table" style="table-layout: fixed">
  <colgroup>
    <col style="width: 8.5rem">
    <col style="width: 18%">
    <col style="width: 32%">
    <col>
  </colgroup>
  <thead>
    <tr>
      <th scope="col">客户端</th>
      <th scope="col">支持平台</th>
      <th scope="col">支持模型</th>
      <th scope="col">Figma 连接方式</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">ChatGPT</th>
      <td>
        <ul>
          <li>Web</li>
          <li>macOS</li>
          <li>Windows</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>GPT 系列</li>
          <li>GPT-6.2 Astra</li>
          <li>GPT-6.2 Sol</li>
        </ul>
      </td>
      <td>通过<a href="https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt">官方 Figma 应用</a>生成 FigJam 图表。读写现有 Figma Design 文件需转用 Codex。</td>
    </tr>
    <tr>
      <th scope="row">Codex</th>
      <td>
        <ul>
          <li>macOS</li>
          <li>Windows</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>OpenAI GPT 系列</li>
        </ul>
      </td>
      <td>配置 Figma 官方远程 MCP 或本地 Figwright。</td>
    </tr>
    <tr>
      <th scope="row">Claude</th>
      <td>
        <ul>
          <li>Web</li>
          <li>macOS</li>
          <li>Windows</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>Claude Opus 5.5</li>
          <li>Claude Sonnet 5.5</li>
        </ul>
      </td>
      <td>通过<a href="https://help.figma.com/hc/en-us/articles/37883260397975-Create-FigJam-diagrams-with-Claude">官方 Figma Connector</a>生成 FigJam 图表。桌面端也可配置本地 MCP。</td>
    </tr>
    <tr>
      <th scope="row">Claude Code</th>
      <td>
        <ul>
          <li>macOS</li>
          <li>Linux</li>
          <li>Windows</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>Claude Opus 5.5</li>
          <li>Claude Sonnet 5.5</li>
          <li>DeepSeek 等</li>
        </ul>
      </td>
      <td>通过 Figma 官方插件接入远程 MCP，或配置本地 Figwright。</td>
    </tr>
    <tr>
      <th scope="row">Google Antigravity</th>
      <td>
        <ul>
          <li>macOS</li>
          <li>Linux</li>
          <li>Windows</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>Gemini 4 Hydrogen</li>
          <li>Gemini 4 Neon</li>
          <li>Gemini 4 Carbon</li>
          <li>配套 Claude 模型</li>
        </ul>
      </td>
      <td>通过<a href="https://antigravity.google/docs/mcp/">自定义 MCP</a>接入本地 Figwright。</td>
    </tr>
    <tr>
      <th scope="row">Cursor</th>
      <td>
        <ul>
          <li>macOS</li>
          <li>Windows</li>
          <li>Linux</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>Composer</li>
          <li>GPT 系列</li>
          <li>Claude 系列</li>
          <li>Gemini 系列</li>
        </ul>
      </td>
      <td>在 Tools &amp; MCP 中添加 Figma 官方插件、远程 MCP 或本地 Figwright。</td>
    </tr>
    <tr>
      <th scope="row">TRAE 中国版</th>
      <td>
        <ul>
          <li>macOS</li>
          <li>Windows</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>Seed</li>
          <li>DeepSeek V4.1 Flash</li>
          <li>自接 API 模型</li>
        </ul>
      </td>
      <td>通过<a href="https://docs.trae.cn/ide_tutorial-mcp-figma">Figma AI Bridge</a>读稿，通过本地 Figwright MCP 写回。</td>
    </tr>
    <tr>
      <th scope="row">WorkBuddy 中国版</th>
      <td>
        <ul>
          <li>macOS</li>
          <li>Windows</li>
        </ul>
      </td>
      <td>
        <ul>
          <li>混元</li>
          <li>MiniMax</li>
          <li>Kimi</li>
        </ul>
      </td>
      <td>在<a href="https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector">自定义连接器</a>中添加本地 Figwright MCP。</td>
    </tr>
  </tbody>
</table>
</div>

## 按场景快速缩圈

- **国内网络直接可用、不想折腾命令行**：先看 WorkBuddy 中国版或 TRAE 中国版，图形界面就能导入 skill 包和配连接器。
- **已有 Claude 或 ChatGPT 付费订阅**：直接用对应桌面客户端或 Codex / Claude Code，Figma 官方远程 MCP 的认证流程最省心。
- **想先免费试跑本地读图与 Figma 读写**：Google Antigravity 免费档（默认 Gemini 4 Hydrogen）配合本地开源 Figwright，不需要购买 Figma 付费开发席位就能跑通读写流程。

确定了中意的客户端之后，进入[选择 Agent](/setup/choose-agent/)对比具体付费和免费档限制，再完成工作区与连接配置。
