# 交接记录

## Roadmap

- FigJam 站点导图的实战分支把最后两个节点都标成了 Stage II。`SITEMAP.md` 以节点顺序和现有提示词生成器的三阶段名称为准，最后一个节点对应「第三阶段：说明与审查」。
- 提示词生成器带有指向旧实战教程的链接。改动教程路径时，同时验证生成器入口的跳转，以及旧 `/docs/*.html` 书签和相关锚点。
- 第一阶段的落点和测量口径在 `SITE-MIGRATION.md`。替换旧书签映射时直接写最终地址，避免先跳到旧栏目再转一次。首屏脚本统计要把 Astro 水合入口的静态依赖计入，并把 `client:visible` 的开销单列。
- 第 2、3、4 阶段新稿与配图存放在 `drafts/`（26 个内容页、1 个案例 PRD 和 7 张 PNG 配图）。实战案例使用「团队设计资产借用台」，当前提供可下载的 PRD 和 Figma 搭建规格。公开托管练习文件后，在准备材料一章补上节点链接。
- 阶段五已将 `drafts/` 接入 Astro，Markdown 的站内根路径在构建时补上 `/agentic-design`。本地验收和新版脚本体积见 `SITE-MIGRATION.md`。当前 macOS 执行环境限制浏览器进程启动，直接跑 Playwright 整套用例会反复触发系统崩溃报告。遇到同样问题时，用内置浏览器抽查本地预览，完整 Chromium 和 WebKit 回归走 GitHub Actions。
- 首轮 Actions 发现 FAQ 的 Figma 排查链接指到了指南首页。排查操作链接应直接打开相关小节。无 JavaScript 的手机回归会实际点击「测试连接」并核对落点。
