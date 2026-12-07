---
title: 维护与发布
---

# 维护与发布

## 每个 skill 独立打包

每个 `skills/<skill-name>/` 是独立安装单元，只维护这份源文件，不手工修改 `dist/` 中的包。每个技能保持自包含，不依赖仓库内的其他技能，也不加入个人插件清单。

使用教程推荐让 Agent 一次安装仓库中的全部技能；安装包仍按技能分别生成，便于手动导入、单项更新和卸载。

新增 skill 时包含：

- `SKILL.md`：YAML 头中的 `name`、`description`，以及工作流正文。
- `references/`：正文实际引用的方法、例稿或规范；引用使用相对路径。
- `agents/openai.yaml`：可选的展示元数据，只填该 skill 的名称、简介和启动提示。其他平台可以忽略。

技能目录与 `name` 一致，使用小写字母、数字和连字符。描述中区分适用任务与相近技能的边界。

## 分享版的边界

本次从作者的个人技能中提炼了共享版，原本机技能未修改。保留工作方法、授权范围、证据判断、状态覆盖与核验要求；调整了以下内容：

- 写回范围和术语服从当前项目约定；Web 交互说明画板统一采用 `Interaction`、纯黑背景、宽 1200、与页面等高并紧贴右侧的规格。
- 删除私人 Figma 链接、file key、节点索引、原始 Home JSON 档案和项目专用业务规则档案。
- 将私人来源基线与逐次改稿记录替换为去标识的方法归纳和虚构示例；不再宣称安装者已读取历史文件。
- 官方 MCP 的配套工具技能只在使用相应工具时按需加载；Figwright 使用其实际工具，不假定存在 `use_figma`。

项目专用规则由使用者在实际任务中提供，不写进通用包。发布包不包含任何账号凭证、用户目录或本机工具配置；`examples/mcp/` 仅是公开工具的通用示例，不会自动安装服务。

## 生成与验证

需要 Python 3.10+，仅使用标准库。在仓库根目录执行：

```bash
python3 scripts/package_skills.py
python3 scripts/package_skills.py --check
```

打包脚本检查技能名、入口、当前使用的精简 YAML 头、技能内相对链接、自包含性和常见私人定位信息，生成：

- `dist/<skill-name>.zip`：包含一个同名顶层文件夹，适合 Claude 等导入器或解压安装。
- `dist/flat/<skill-name>.zip`：根层直接包含 `SKILL.md`，适合明确要求该格式的导入器。
- `dist/SHA256SUMS`：六个独立包的 SHA-256 校验值。

每个包自动带 Apache-2.0 许可证。ZIP 使用固定时间戳和文件顺序，在相同运行环境下可以重复生成相同字节。`--check` 不修改文件，可发现源文件与压缩包不一致、遗留旧包和本地文档断链。

### Web 工作流版本

`_data/web_workflow.json` 中的 `version` 是 Web 提示词与两个 Web skill 的配套版本，与项目的 `VERSION` 分开管理。生成器会要求 Agent 检查实际加载的 skill 版本。Agent 无法确认时，应停止任务并说明情况；网页本身不读取本地技能。

修改两个 Web skill、其参考资料或 `assets/js/prompt-generators.js` 后，先更新 `_data/web_workflow.json` 的版本号，再执行：

```bash
python3 scripts/package_skills.py --sync-workflow
python3 scripts/package_skills.py --check
```

第一条命令把版本写入两个 skill，并生成 `dist/versions/<版本号>/` 下的标准包、平铺包和校验清单。旧版本目录须保留，供已经复制旧提示词的用户下载。清单同时记录提示词生成代码和安装包的哈希值；同一版本内容发生变化时打包会失败，必须换新版本，不要覆盖旧目录。`--check` 会检查当前版本的标识、清单和安装包。

脚本只支持本仓库当前的 `name` / `description` YAML 头；未来增加多行 YAML 或其他前置信息时，应先同步校验逻辑。常见模式扫描不能替代人工检查，也不能保证检测所有敏感业务信息。

## 发一个新版本

1. 修改对应 skill 及其必要参考资料，确保不依赖私人来源。
2. 更新 `VERSION` 和 README 中的版本号；平台步骤变化时重新核对官方文档，并更新核对日期。
3. 运行打包和 `--check`。人工检查修改过的任务边界、示例和跨平台工具依赖。
4. 在实际使用的客户端只安装受影响的一项，验证技能与参考资料可发现。涉及 Figma 时用明确的测试文件检查读写与渲染，不覆盖用户工作稿。
5. 在 `docs/releases/<版本号>.md` 写发布说明，提交源文件、文档、下载包和校验值。发布 GitHub Release 时，分别附上需要的独立安装包及校验文件；保持仓库下载链接可用。

Release 中的兼容包命名为 `<skill-name>-flat.zip`，其余标准包名称不变。Release 的 `SHA256SUMS` 按附件名生成，与仓库 `dist/` 中带子目录的校验文件分别使用。

结构校验不代表五个平台安装已实测，静态截图也不代表运行产品已测试。记录实际通过的验证层级即可。

## 开发新版教程站

Astro 站点使用 Node.js 24 和 npm。在仓库根目录运行：

```bash
npm ci
npm run dev
```

访问 `http://localhost:4321/agentic-design/`。执行类型检查、静态构建和浏览器验证：

```bash
npm run check
npm run build
npx playwright install chromium webkit
npm test
```

构建产物位于 `site-dist/`，技能包位于 `dist/`。PR 和 `main` 的 Astro site 工作流会运行检查并上传预览产物。栏目和文章目录见 [SITEMAP.md](SITEMAP.md)，重写与上线顺序见 [ROADMAP.md](ROADMAP.md)。

界面组件来自 [Cult UI 官方 registry](https://www.cult-ui.com/docs)，用 React 19、Tailwind CSS 4 和 shadcn/ui 的主题变量。用 `npx shadcn@latest add @cult-ui/<组件名>` 导入新组件。已有组件位于 `src/components/ui/`，同目录保留官方 MIT 许可证。更新 Organic Card 时保留 Astro 适配：用原生链接和图片，正文默认可见。页面与栏目使用构建时渲染的组件，涉及交互状态时按需启用客户端脚本。

### 新增教程

1. 将 [文章模板](templates/article/index.md) 复制到 `drafts/<section>/<slug>/index.md`，目录名使用小写英文、数字和连字符。
2. 在文件头填写标题、描述、路径、栏目、排序和章节。正文用 Markdown，配图放在同一目录下的 `images/`，并写清替代文本。站内链接使用以 `/` 开头的目标路径，构建时会补上部署前缀。
3. 用 `npm run dev` 预览，检查章节跳转、手机阅读和配图。文章页、栏目页和顶栏下拉会在构建时读取这些文稿。

需要固定章节网址时，在标题末尾写 `{#anchor-id}`。更名时可在章节正文中保留 `<a id="old-anchor"></a>`，并在文件头登记到 `aliases`。

## 维护文档网站

GitHub Pages 使用 GitHub Actions 作为发布来源。确认 `main` 上的 Astro site 构建通过后，在 Actions 中手动运行该工作流并勾选 `deploy`。

发布后检查首页、栏目、旧书签、提示词预览和 ZIP 下载。查看 Actions 部署记录可核对线上对应的提交。

旧书签由 Astro 跳转到新版栏目和章节。映射维护在 `src/lib/guide-redirects.ts`。修改新版章节锚点时，同时更新对应映射和浏览器测试。
