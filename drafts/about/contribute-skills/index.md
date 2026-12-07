---
title: "贡献设计技能"
path: "/about/contribute-skills/"
section: "about"
order: 30
description: "说明如何把团队或个人总结出的设计工作规矩写成一个自包含的 Skill，完成校验试跑并提交到仓库。"
anchors:
  - id: "write-a-skill"
    title: "编写自己的技能"
    aliases:
      - "when-to-write-skill"
      - "skill-anatomy"
  - id: "skill-template"
    title: "技能模板"
    aliases:
      - "skill-example"
  - id: "test-a-skill"
    title: "打包校验与试跑"
    aliases:
      - "install-and-test"
      - "skill-maintenance"
  - id: "pull-request"
    title: "在 GitHub 仓库提交变更请求"
---

# 贡献设计技能

如果你在每轮对话里都要反复提醒 Agent 同一套规矩（例如“B 端列表的空状态必须区分首次无数据和搜索无结果”“弹窗确认不能丢掉表单现场”），就值得把这些规则写成一份独立的 Skill。

## 编写自己的技能 {#write-a-skill}

<a id="when-to-write-skill"></a>
<a id="skill-anatomy"></a>

写一个大家都能安全复用的设计技能，关键在于把“方法规则”和“私人项目内容”彻底拆开。开工前先定清四件事：

1. **适用任务与边界（写进 `description`）**：一句话讲清这个技能管什么、不管什么。例如“用于评审后台表单的校验状态与边界提示；不用于前端代码实现或视觉海报设计”。边界写清后，Agent 在多技能并存时才不会误触发。
2. **所需材料与只读约束**：明确告诉 Agent 启动前必须先看哪些材料（PRD、组件库节点或定稿参考），以及默认只读哪里、允许写回哪里。缺少材料时要先停下来问，不能自己编数值。
3. **执行步骤与检查清单**：把平时做设计或评审时的检查顺序拆成可核对的条目（例如先查布局结构、再查控件实例引用、最后查异常与空态），避免使用“合理提示”“优化体验”这种不可验证的表述。
4. **交付格式与自包含原则**：规定最终输出是一份纯黑 `Interaction` 板、一段 Markdown 评审报告，还是一个 Figma Section。每个技能文件夹必须自包含，不能依赖仓库里另一个技能才能工作，也不要假设使用者已经安装特定的私有工具。

## 技能模板 {#skill-template}

<a id="skill-example"></a>

### 最小技能目录结构

仓库的每个技能都存放在 `skills/<skill-name>/` 下，目录名与 `SKILL.md` 里的 `name` 必须完全一致（只用小写字母、数字和连字符，不超过 64 个字符）：

```text
skills/your-design-skill/
├── SKILL.md                  # 必填：YAML 头 + 核心工作流正文
├── references/               # 选填：被 SKILL.md 用相对路径引用的细则或去标识例稿
│   └── checklist.md
└── agents/                   # 选填：部分客户端的展示元数据
    └── openai.yaml
```

### 可直接填写的 `SKILL.md` 模板

仓库打包脚本对 YAML 头做了精简校验，目前只支持 `name` 和 `description` 两个单行字段（`description` 不超过 1024 个字符）。复制下面模板开始写即可：

```markdown
---
name: your-design-skill
description: 依据团队交互与设计规范，完成 [适用场景]；不用于 [明确排除的边界任务]。
---

# [技能中文标题]

一句话说明本技能帮助设计师交付什么产物。

## 1. 适用范围与读写边界
- 输入材料：需要用户提供 [PRD / Figma 节点链接 / 参考样例]。
- 读写约定：默认只读参考区和组件库，仅在用户指定的目标区域写入；连接只读时交付可复制的文字草稿。
- 缺失规则处理：遇到未定义的产品规则单列在「待确认清单」，不得把猜测写成既定结论。

## 2. 执行步骤
1. 读取输入材料并确认版本，先核对已有页面状态再展开细节。
2. 按 [核心检查项，如空状态 / 表单校验 / 按钮禁用态] 逐项检查或生成画面。
3. 如果需要加载细分细则，阅读 [检查细则](references/checklist.md)。

## 3. 交付与检查
- 交付物：[说明产出格式、尺寸或文本结构]。
- 核对要点：列出 2 至 4 条可直接逐项打钩的验收标准，并明确区分静态设计核对与真实运行测试。
```

## 打包校验与试跑 {#test-a-skill}

<a id="install-and-test"></a>
<a id="skill-maintenance"></a>

写完技能后，必须先在本地通过**结构打包检查**和**实际客户端试跑**，不要只凭肉眼读一遍就提 PR。

### 1. 运行仓库打包与脱敏检查

确保电脑有 Python 3.10+（无需额外第三方库），在仓库根目录运行：

```bash
python3 scripts/package_skills.py
python3 scripts/package_skills.py --check
```

脚本会自动校验以下五项，并重新生成 `dist/<skill-name>.zip`、`dist/flat/<skill-name>.zip` 和 `dist/SHA256SUMS`：

- 目录名与 `SKILL.md` 的 `name` 格式一致，`description` 非空且在长度限制内；
- `SKILL.md` 与 `references/` 里没有指向技能目录外部的断链或符号链接；
- 没有残留 `.DS_Store`、隐藏文件或 `__pycache__`；
- 文本内没有包含本机用户路径（如 `/Users/...`）或私人 Figma 文件与节点链接；
- 如果修改了现有的 `web-prototype-design` 或 `web-interaction-spec`，需按 [CONTRIBUTING.md · Web 工作流版本](https://github.com/OrsonKrennlc/agentic-design/blob/main/CONTRIBUTING.md#web-工作流版本) 同步版本号，不可直接覆盖已发布版本目录。

### 2. 在实际客户端里做一次干净试跑

把刚打出的标准 ZIP（或技能文件夹）装进至少一个客户端（如 Antigravity、Codex、Claude Code 或 WorkBuddy），新开一个干净对话，拿一套不含任何内部隐私的练习 PRD 和测试画布跑一遍：

- 确认 Agent 能识别并真正加载到你写的 `SKILL.md` 和 `references/`；
- 检查它是否真的遵守了只读约束与待确认清单要求；
- 如果涉及 Figma 写入，在专门的测试文件里检查结果图层和排版，不覆盖任何工作稿。

## 在 GitHub 仓库提交变更请求 {#pull-request}

确认校验与试跑无误后，在 GitHub 提交 Pull Request：

1. **PR 中应包含的文件**：
   - `skills/<skill-name>/` 下的全部源文件（`SKILL.md`、用到的 `references/` 及可选的 `agents/openai.yaml`）；
   - 运行 `python3 scripts/package_skills.py` 后更新的 `dist/` 对应安装包和 `dist/SHA256SUMS`（或按仓库当前要求随附）；
   - 如果修改了站点目录或技能下载列表，同步更新对应的页面入口。
2. **PR 描述中必须附上的试跑记录**：
   - 写明这个技能解决了哪一类设计场景、和现有三个技能（`web-prototype-design`、`web-interaction-spec`、`tvos-interaction-spec`）有什么边界区别；
   - 附上**实际试跑结果**：用了哪个客户端和模型、拿什么脱敏练习任务测的、Agent 的实际表现如何（不要贴私人 Figma 链接或内部产品截图）；
   - 确认 `python3 scripts/package_skills.py --check` 已通过。
