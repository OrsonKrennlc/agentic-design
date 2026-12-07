# 交接记录

## Roadmap

- FigJam 站点导图的实战分支把最后两个节点都标成了 Stage II。`SITEMAP.md` 以节点顺序和现有提示词生成器的三阶段名称为准，最后一个节点对应「第三阶段：说明与审查」。
- 提示词生成器带有指向旧实战教程的链接。改动教程路径时，同时验证生成器入口的跳转，以及旧 `/docs/*.html` 书签和相关锚点。
- 第一阶段的落点和测量口径在 `SITE-MIGRATION.md`。替换旧书签映射时直接写最终地址，避免先跳到旧栏目再转一次。首屏脚本统计要把 Astro 水合入口的静态依赖计入，并把 `client:visible` 的开销单列。
- 第 2、3、4 阶段新稿与配图存放在 `drafts/`（26 个内容页、1 个案例 PRD 和 7 张 PNG 配图）。实战案例使用「团队设计资产借用台」，当前提供可下载的 PRD 和 Figma 搭建规格。公开托管练习文件后，在准备材料一章补上节点链接。
- 阶段五已将 `drafts/` 接入 Astro，Markdown 的站内根路径在构建时补上 `/agentic-design`。本地验收和新版脚本体积见 `SITE-MIGRATION.md`。当前 macOS 执行环境限制浏览器进程启动，直接跑 Playwright 整套用例会反复触发系统崩溃报告。遇到同样问题时，用内置浏览器抽查本地预览，完整 Chromium 和 WebKit 回归走 GitHub Actions。
- 首轮 Actions 发现 FAQ 的 Figma 排查链接指到了指南首页。排查操作链接应直接打开相关小节。无 JavaScript 的手机回归会实际点击「测试连接」并核对落点。
- FAQ 修复随预览分支 `handbook/site-migration` 的提交 `72fcd24` 通过了 38 项 Chromium 和 WebKit 回归，且已核对发布预览产物。[Actions 运行](https://github.com/OrsonKrennlc/agentic-design/actions/runs/47779677291) · [astro-preview](https://github.com/OrsonKrennlc/agentic-design/actions/runs/47779677291/artifacts/16041759317)。已完成预览验证，合入 `main` 和部署 GitHub Pages 是下一阶段。
- 当前本地版使用 Agentic Design 站名。技巧与关于合并为页内章节，两篇贡献说明原先同名的 `#pull-request` 分别映射到 `#article-pull-request` 和 `#skill-pull-request`。更新旧书签时直接指向最终页内锚点。文章标题和正文共用网格，调整列宽时同时核对桌面和手机的左边线。
- 简介、安装与配置、实战保留居中的栏目入口版式。使用技巧与常见问题和关于是独立文章页，复用左侧页内目录，标题与正文左对齐。切换这两个页面的版式时保留先前的 `#section-title` 和章节锚点。
- Markdown 表格单元格需要真正的列表时，可以用 HTML。构建器只给 Markdown 生成的表格自动加样式和窄屏滚动容器，手写表格须显式加上 `navy-table` 和 `navy-table-wrap`。
- 文章的阅读宽度应限制在标题与正文共用的列上。标题下方的分割线和底部章节导航从该列继承宽度，避免比正文长出一截。
- 首页内容卡片也使用 `footer`。核对全站底栏时，通过 `contentinfo` 或 `.navy-footer-wrap` 定位，再测量四列快捷链接的整体中心线。
