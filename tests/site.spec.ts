import { readFileSync } from 'node:fs';
import process from 'node:process';
import { expect, test } from '@playwright/test';

const workflow = JSON.parse(readFileSync(new URL('../_data/web_workflow.json', import.meta.url), 'utf8'));

test('all Sitemap routes return 200, reload cleanly, and downloads keep their paths', async ({ page, request }) => {
  const sitemap = readFileSync(new URL('../SITE-MIGRATION.md', import.meta.url), 'utf8')
    .split('## 旧页面下线清单')[0];
  const nodes = [...sitemap.matchAll(/^\| (.+?) \| `(\/[^#`]*)(#[^`]+)?` \|/gm)];
  const routes = nodes.filter(([, , , anchor]) => !anchor).map(([, heading, path]) => ({
    path: path === '/' ? './' : path.slice(1),
    heading,
  }));
  expect(nodes).toHaveLength(51);
  expect(routes).toHaveLength(20);
  routes.push({ path: 'toolkit/prompt-builder/', heading: '提示词生成器' });

  const favicon = page.locator('head link[rel="icon"]');
  let faviconHref: string | null = null;
  for (const { path, heading } of routes) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1, name: heading, exact: true })).toBeVisible();
    await expect(page).toHaveTitle(path === './' ? 'Agentic Design' : `${heading} | Agentic Design`);
    await expect(page.getByRole('contentinfo').getByText('START NOW', { exact: false })).toHaveCount(0);
    faviconHref ??= await favicon.getAttribute('href');
    expect(faviconHref).toMatch(/\/_astro\/favicon\.[\w-]+\.png$/);
    await expect(favicon).toHaveAttribute('href', faviconHref!);
    expect((await page.reload())?.status()).toBe(200);
  }

  for (const [, , path, anchor] of nodes) {
    if (!anchor) continue;
    const target = await request.get(path.slice(1));
    await expect(target).toBeOK();
    expect(await target.text()).toContain(`id="${anchor.slice(1)}"`);
  }

  const icon = await request.get(faviconHref!);
  await expect(icon).toBeOK();
  expect(icon.headers()['content-type']).toMatch(/^image\/png\b/);
  const redirect = await request.get('docs/figma.html');
  expect(await redirect.text()).toContain(`rel="icon" href="${faviconHref}"`);

  const zip = await request.get('dist/flat/web-interaction-spec.zip');
  await expect(zip).toBeOK();
  expect((await zip.body()).subarray(0, 4).toString('hex')).toBe('504b0304');
  await expect(await request.get('examples/mcp/figwright.json')).toBeOK();
  const manifest = await request.get(`dist/versions/${workflow.version}/manifest.json`);
  await expect(manifest).toBeOK();
  expect((await manifest.json()).version).toBe(workflow.version);

  expect((await page.goto('missing-page/'))?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: '页面未找到' })).toBeVisible();
  await page.getByRole('link', { name: '返回主页' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'The handbook' })).toHaveCSS('font-style', 'italic');
});

test('published bookmarks open the relevant sections in the new guides', async ({ page }) => {
  const bookmarks = [
    ['docs/agent_intro.html#划清参考区和作业区', 'practice/prepare-materials/#references-and-workspace'],
    ['docs/platforms.html#workbuddy', 'practice/install-skills/#workbuddy'],
    ['docs/figma.html#3-方案二figwright推荐社区方案', 'setup/connect-figma/#figwright'],
    ['docs/chatgpt_figma.html#2-安装原生-figma-插件', 'setup/connect-figma/#chatgpt'],
    ['docs/workbuddy_figwright.html#3-在-workbuddy-中信任并启用-mcp', 'setup/connect-figma/#workbuddy'],
    ['docs/usage.html#pg-stage-two', 'toolkit/prompt-builder/#pg-stage-two'],
    ['docs/usage.html#section', 'practice/install-skills/#tv-interaction-spec'],
    ['CONTRIBUTING.html#维护文档网站', 'about/#writing-template'],
    ['prompt-generator/#pg-stage-three', 'toolkit/prompt-builder/#pg-stage-three'],
    ['workflows/review/#issue-triage', 'practice/spec-and-review/#check-output'],
    ['toolkit/examples/', 'practice/prepare-materials/#example-prd'],
    ['faq/#figma', 'tips/#figma'],
    ['tips/faq/#workflow', 'tips/#workflow'],
    ['tips/number-canvases/', 'tips/#number-canvases'],
    ['about/contribute-articles/#pull-request', 'about/#article-pull-request'],
    ['about/contribute-skills/#pull-request', 'about/#skill-pull-request'],
  ] as const;

  for (const [oldUrl, newUrl] of bookmarks) {
    await page.goto(oldUrl);
    await expect(page).toHaveURL(newUrl);
    await expect(page.locator(':target')).toBeVisible();
  }

  await page.goto('docs/chatgpt_figma.html#unknown');
  await expect(page).toHaveURL('setup/connect-figma/#chatgpt');
});

test('retired routes return 404', async ({ request }) => {
  for (const path of ['patterns/', 'patterns/workspace-layout/', 'patterns/human-in-the-loop/', 'patterns/trust-and-errors/', 'about/changelog/']) {
    expect((await request.get(path)).status()).toBe(404);
  }
});

test('desktop navigation exposes the 5 Sitemap sections and prompt builder CTA', async ({ page }) => {
  await page.goto('intro/models-and-agents/');
  const header = page.getByRole('banner');
  const nav = header.getByRole('navigation', { name: '站点导航' });
  const wordmark = header.getByRole('link', { name: 'Agentic Design' });
  await expect(wordmark).toBeVisible();

  for (const width of [960, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const navBounds = (await nav.boundingBox())!;
    const brandBounds = (await wordmark.boundingBox())!;
    expect(brandBounds.x + brandBounds.width).toBeLessThanOrEqual(navBounds.x);
  }

  await expect(nav.locator('> ul > li.nav-group > a.nav-link')).toHaveText(['简介', '安装与配置', '实战', '使用技巧与常见问题', '关于']);
  await page.evaluate(() => window.scrollTo(0, 600));
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  expect((await header.boundingBox())?.y).toBe(0);
  await header.locator('.header-actions').getByRole('link', { name: '提示词生成器', exact: true }).click();
  await expect(page).toHaveURL(/\/toolkit\/prompt-builder\/$/);
});

test('the hero header fades to frosted white as the page scrolls', async ({ page }) => {
  await page.goto('./');
  const header = page.getByRole('banner');
  const surfaceOpacity = () => header.evaluate(element => {
    const channels = getComputedStyle(element).backgroundColor.match(/[\d.]+/g);
    return Number(channels?.[3] ?? 1);
  });

  await expect.poll(surfaceOpacity).toBe(0);
  await expect(header).toHaveAttribute('data-over-dark', '');
  const headerLabels = header.locator('.wordmark, .nav-link, .header-actions a, .mobile-toggle');
  expect(await headerLabels.evaluateAll(labels => labels.every(label => getComputedStyle(label).textShadow === 'none'))).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 68));
  await expect.poll(surfaceOpacity).toBeCloseTo(0.41, 2);
  await page.evaluate(() => window.scrollTo(0, 180));
  await expect.poll(surfaceOpacity).toBeCloseTo(0.82, 2);
  await expect(header).not.toHaveAttribute('data-over-dark', '');
  expect((await header.boundingBox())?.y).toBe(0);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(surfaceOpacity).toBe(0);
});

test('desktop hover keeps dropdown open and Escape closes it', async ({ page }) => {
  await page.goto('./');
  const nav = page.getByRole('navigation', { name: '站点导航' });
  const startLink = nav.getByRole('link', { name: '简介', exact: true });
  const workflowsLink = nav.getByRole('link', { name: '实战', exact: true });
  const panel = nav.locator('#nav-intro');
  const firstChild = panel.getByRole('link', { name: '大模型和 Agent', exact: true });

  await page.evaluate(() => window.scrollTo(0, 600));
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  expect((await page.getByRole('banner').boundingBox())?.y).toBe(0);
  await startLink.hover();
  await expect(startLink).toHaveAttribute('aria-expanded', 'true');
  await expect(firstChild).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(startLink).toHaveAttribute('aria-expanded', 'false');
  await expect(firstChild).toBeHidden();

  await workflowsLink.hover();
  await expect(workflowsLink).toHaveAttribute('aria-expanded', 'true');
  await workflowsLink.click();
  await expect(page).toHaveURL(/\/practice\/$/);
});

test('desktop hover closes after 200ms and re-entering cancels the close', async ({ page }) => {
  await page.goto('./');
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));

  const panel = page.locator('#nav-intro');
  const group = page.locator('[data-nav-group]').filter({ has: panel });
  const mouse = { pointerType: 'mouse' };

  await group.dispatchEvent('pointerenter', mouse);
  await group.dispatchEvent('pointerleave', mouse);
  await page.clock.runFor(199);
  expect(await panel.isVisible()).toBe(true);
  await page.clock.runFor(1);
  expect(await panel.isHidden()).toBe(true);

  await group.dispatchEvent('pointerenter', mouse);
  await group.dispatchEvent('pointerleave', mouse);
  await page.clock.runFor(100);
  await group.dispatchEvent('pointerenter', mouse);
  await page.clock.runFor(200);
  expect(await panel.isVisible()).toBe(true);
});

test('keyboard users can open dropdowns with ArrowDown and restore focus with Escape', async ({ page, browserName }) => {
  const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await page.goto('./');
  await page.keyboard.press(tab);
  await expect(page.getByRole('link', { name: '跳到主要内容' })).toBeFocused();

  const nav = page.getByRole('navigation', { name: '站点导航' });
  const startLink = nav.getByRole('link', { name: '简介', exact: true });
  await startLink.focus();
  await expect(startLink).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowDown');
  await expect(nav.locator('#nav-intro').getByRole('link', { name: '大模型和 Agent', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(startLink).toBeFocused();
  await expect(startLink).toHaveAttribute('aria-expanded', 'false');
});

test('prompt builder validates, previews and copies all 3 workflow stages', async ({ page, browserName }) => {
  if (browserName === 'chromium') await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('toolkit/prompt-builder/');
  const workbench = page.locator('[data-prompt-workbench]');
  const stages = workbench.getByRole('navigation', { name: '工作流阶段' });
  const copyPlan = workbench.getByRole('button', { name: '复制全局规划提示词' });
  const copyPrototype = workbench.getByRole('button', { name: '复制模块 UX 提示词' });
  const copyReview = workbench.getByRole('button', { name: '复制说明与审查提示词' });
  const library = workbench.getByLabel(/^组件库链接/);

  await expect(stages.getByRole('link', { name: '全局规划' })).toHaveAttribute('aria-current', 'step');
  await expect(workbench.getByRole('heading', { name: '制作原型' })).toBeHidden();
  await expect(workbench.getByLabel('全局规划提示词')).toBeVisible();
  await expect(copyPlan).toBeDisabled();
  await workbench.getByLabel(/^完整 PRD/).fill('task-manager.md');
  await library.fill('https://example.com/design');
  await library.blur();
  await expect(library).toHaveAttribute('aria-invalid', 'true');
  await expect(copyPlan).toBeDisabled();

  await library.fill('https://www.figma.com/design/demo/Library?node-id=0-1');
  await expect(copyPlan).toBeEnabled();
  const prompt = await workbench.locator('[data-output="one"]').inputValue();
  expect(prompt).toContain('task-manager.md');
  expect(prompt).toContain('https://www.figma.com/design/demo/Library?node-id=0-1');
  expect(prompt).toContain('Figma 保持只读');
  expect(prompt).toContain(`工作流版本均为 ${workflow.version}`);
  if (browserName === 'chromium') {
    await copyPlan.click();
    await expect(workbench.getByRole('status')).toContainText('已复制第一阶段提示词');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(prompt);
  }

  await workbench.getByText('设计参考与布局').click();
  await workbench.getByLabel('页面整体布局').selectOption('split');
  await stages.getByRole('link', { name: '制作原型' }).click();
  await expect(page).toHaveURL('toolkit/prompt-builder/#pg-stage-two');
  await expect(workbench.getByLabel(/^完整 PRD/)).toHaveValue('task-manager.md');
  await expect(library).toHaveValue('https://www.figma.com/design/demo/Library?node-id=0-1');
  await workbench.getByLabel(/^这次制作的模块/).fill('任务管理');
  await workbench.getByLabel(/^Figma 作业区链接/).fill('https://www.figma.com/design/demo/Practice?node-id=1-2');
  await workbench.getByLabel('已确认的全局规划').selectOption('provided');
  await expect(copyPrototype).toBeDisabled();
  await workbench.getByLabel(/^规划位置或已确认内容/).fill('先做任务管理列表和新建弹窗');
  await expect(copyPrototype).toBeEnabled();
  const prototype = await workbench.locator('[data-output="two"]').inputValue();
  expect(prototype).toContain('空白');
  expect(prototype).toContain('1200 px');
  expect(prototype).toContain('先做任务管理列表和新建弹窗');
  expect(prototype).toContain('左右分栏布局');
  if (browserName === 'chromium') {
    await copyPrototype.click();
    await expect(workbench.getByRole('status')).toContainText('已复制第二阶段提示词');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(prototype);
  }

  await workbench.getByLabel(/^规划位置或已确认内容/).clear();
  await stages.getByRole('link', { name: '说明与审查' }).click();
  await expect(library).toBeHidden();
  await workbench.getByLabel(/^当前原型链接/).fill('https://www.figma.com/design/demo/Practice?node-id=1-3');
  await expect(copyReview).toBeEnabled();
  const review = workbench.locator('[data-output="three"]');
  await expect(review).toHaveValue(/UX 原型保持只读.*Review Notes/);
  await workbench.getByText('说明样例、语言与修改权限').click();
  await workbench.getByLabel(/^同时修改已查明的原型问题/).check();
  await expect(review).toHaveValue(/只修正本模块内有明确依据的问题/);
  if (browserName === 'chromium') {
    await copyReview.click();
    await expect(workbench.getByRole('status')).toContainText('已复制第三阶段提示词');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await review.inputValue());
  }

  await page.goBack();
  await expect(stages.getByRole('link', { name: '制作原型' })).toHaveAttribute('aria-current', 'step');
  await expect(workbench.getByLabel(/^这次制作的模块/)).toHaveValue('任务管理');
  await page.goForward();
  await expect(workbench.locator('[data-copy="three"]')).toBeEnabled();
});

test('prompt builder opens a linked stage directly and fits narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('toolkit/prompt-builder/#pg-stage-three');
  const workbench = page.locator('[data-prompt-workbench]');
  const activeStage = workbench.getByRole('link', { name: '说明与审查', exact: true });
  await expect(activeStage).toHaveAttribute('aria-current', 'step');
  const banner = (await page.getByRole('banner').boundingBox())!;
  expect((await activeStage.boundingBox())?.y).toBeGreaterThanOrEqual(banner.y + banner.height);
  await expect(workbench.getByLabel(/^当前原型链接/)).toBeVisible();
  await expect(workbench.getByLabel(/^组件库链接/)).toBeHidden();
  await expect(workbench.getByLabel('说明与审查提示词')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('homepage shows Navy mosaic pathways, workflow directory, and skill downloads', async ({ page }) => {
  await page.goto('./');
  const main = page.getByRole('main');
  const hero = main.locator('section').first();
  const start = hero.getByRole('link', { name: '开始', exact: true });
  await expect(start).toHaveAttribute('href', /\/intro\/$/);
  await expect(hero.getByRole('link')).toHaveCount(1);
  const lead = hero.locator('.home-hero-lead');
  await expect(lead).toHaveText('面向产品与交互设计师的 Agent 手册。从连接 Figma 开始，用一套案例完成规划、原型、交互说明和审查。');
  await expect(lead).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(main.getByRole('heading', { level: 2, name: '手册目录', exact: true })).toBeVisible();
  await expect(main.getByRole('heading', { level: 2, name: '实战步骤', exact: true })).toBeVisible();
  await expect(main.locator('.section-intro-head p, .downloads-sub')).toHaveCount(0);
  const rows = main.locator('.navy-hairline-row');
  await expect(rows.locator('h3')).toHaveText(['明确实战目标', '安装 skill', '准备产品需求文档与参考资料', '第一阶段：全局规划', '第二阶段：制作原型', '第三阶段：说明与审查']);
  await expect(rows.locator('p')).toHaveCount(0);
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const heading = (await main.getByRole('heading', { level: 1 }).boundingBox())!;
    const copy = (await lead.boundingBox())!;
    const button = (await start.boundingBox())!;
    expect(heading.y + heading.height).toBeLessThan(copy.y);
    expect(copy.y + copy.height).toBeLessThan(button.y);
    for (const box of [heading, copy, button]) {
      expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThanOrEqual(1);
    }
    expect(button.width).toBeGreaterThanOrEqual(104);
    expect(button.height).toBeGreaterThanOrEqual(44);
  }
  await expect(main.locator('.pathway-mosaic > a')).toHaveCount(5);
  await expect(main.locator('.pathway-mosaic').getByRole('link', { name: /使用技巧与常见问题/ })).toHaveAttribute('href', /\/tips\/$/);
  await expect(main.getByRole('link', { name: '下载 Web 原型设计 标准 ZIP' })).toHaveAttribute('href', /\/dist\/web-prototype-design\.zip$/);
  await expect(main.getByRole('link', { name: '下载 TV 端交互说明 Flat ZIP' })).toHaveAttribute('href', /\/dist\/flat\/tvos-interaction-spec\.zip$/);
  await expect(main.getByRole('link', { name: '安装说明' })).toHaveAttribute('href', /\/practice\/install-skills\/$/);
});

test('the homepage Start button expands on hover and keyboard focus', async ({ page }) => {
  await page.goto('./');
  const start = page.getByRole('main').getByRole('link', { name: '开始', exact: true });
  const fill = start.locator('.home-start-fill');
  await expect(fill).toHaveCSS('opacity', '0');
  const restingBox = await start.boundingBox();

  await start.hover();
  await expect(fill).toHaveCSS('opacity', '1');
  await expect(fill).toHaveCSS('clip-path', 'inset(0px round 999px)');
  expect(await start.boundingBox()).toEqual(restingBox);

  await page.mouse.move(0, 0);
  await expect(fill).toHaveCSS('opacity', '0');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.keyboard.press('Tab');
  await start.focus();
  await expect(fill).toHaveCSS('transition-duration', '0s');
  await expect(fill).toHaveCSS('clip-path', 'inset(0px round 999px)');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/intro\/$/);
});

test('landing pages center their content and articles align with their titles', async ({ page }) => {
  const main = page.getByRole('main');
  for (const path of ['./', 'intro/', 'setup/', 'practice/']) {
    await page.goto(path);
    await expect(main.locator('.article-sidebar')).toHaveCount(0);
    const containers = await main.locator('.container-narrow').all();
    expect(containers.length).toBeGreaterThanOrEqual(2);

    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const heading = (await main.getByRole('heading', { level: 1 }).boundingBox())!;
      expect(Math.abs(heading.x + heading.width / 2 - width / 2)).toBeLessThanOrEqual(1);
      for (const container of containers) {
        const box = (await container.boundingBox())!;
        expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThanOrEqual(1);
      }
      if (path !== './') {
        const lead = main.locator('.section-hero-lead');
        const body = main.getByRole('article');
        for (const block of [lead, body]) {
          const box = (await block.boundingBox())!;
          expect(Math.abs(box.x + box.width / 2 - width / 2)).toBeLessThanOrEqual(1);
        }
        await expect(lead).toHaveCSS('text-align', 'center');
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  }

  const heading = main.getByRole('heading', { level: 1 });
  const article = main.getByRole('article');
  for (const [path, anchor] of [['setup/choose-agent/', '#paid'], ['tips/', '#faq'], ['about/', '#feedback']]) {
    await page.goto(path);
    await expect(main.locator('.article-header a')).toHaveCount(0);
    const directory = main.locator('.article-sidebar').getByRole('navigation', { name: '本页目录' });
    await expect(directory.locator(`a[href="${anchor}"]`)).toBeVisible();
    for (const width of [390, 960, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const titleBox = (await heading.boundingBox())!;
      const bodyBox = (await article.boundingBox())!;
      const directoryBox = (await directory.boundingBox())!;
      expect(Math.abs(titleBox.x - bodyBox.x)).toBeLessThanOrEqual(1);
      if (width < 896) expect(directoryBox.y).toBeLessThan(bodyBox.y);
      else expect(directoryBox.x + directoryBox.width).toBeLessThan(bodyBox.x);
    }
  }
  await expect(main.getByRole('link', { name: '@orsonkrennlc', exact: true })).toHaveAttribute('href', 'https://github.com/orsonkrennlc');
});

test('the site footer has a centered byline and no Start Now block', async ({ page }) => {
  await page.goto('intro/models-and-agents/');
  await expect(page.getByRole('main').locator('#readonly-vs-writable')).toHaveCount(0);
  await expect(page.getByText('只读模式和可写模式怎么选', { exact: true })).toHaveCount(0);
  const footer = page.getByRole('contentinfo');
  const byline = footer.getByText('Agentic Design by @orsonkrennlc', { exact: true });
  const columns = footer.locator('.navy-footer-col');
  await expect(columns).toHaveCount(4);
  await expect(columns.last().getByRole('link')).toHaveText(['使用技巧与常见问题', '关于']);
  const brandGroup = footer.locator('.navy-footer-brand');
  await expect(brandGroup.getByRole('link', { name: 'Agentic Design' })).toBeVisible();
  await expect(brandGroup.locator('.navy-footer-version')).toHaveText(`v${workflow.version}`);
  await expect(byline).toBeVisible();
  await expect(footer.getByText('START NOW', { exact: false })).toHaveCount(0);
  await expect(footer.getByRole('link', { name: '关于本站' })).toHaveCount(0);
  await expect(footer.getByRole('link', { name: 'GitHub', exact: true })).toBeVisible();
  for (const width of [320, 640, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const footerBox = (await footer.boundingBox())!;
    const bylineBox = (await byline.boundingBox())!;
    expect(Math.abs((bylineBox.x + bylineBox.width / 2) - (footerBox.x + footerBox.width / 2))).toBeLessThanOrEqual(1);
  }

  await page.goto('./');
  await expect(footer.getByText('START NOW', { exact: false })).toHaveCount(0);
  await expect(footer.getByRole('link', { name: '使用技巧与常见问题', exact: true })).toHaveAttribute('href', /\/tips\/$/);
});

test('the new case PRD, illustrations, and chapter navigation are published', async ({ page }) => {
  await page.goto('practice/prepare-materials/');
  const prdLink = page.getByRole('link', { name: 'asset-lending-prd.md' });
  const href = await prdLink.getAttribute('href');
  expect(href).toBeTruthy();
  const prd = await page.request.get(new URL(href!, page.url()).href);
  await expect(prd).toBeOK();
  expect(await prd.text()).toContain('团队设计资产借用台');

  const figure = page.getByRole('img', { name: /练习文件画布分区示意图/ });
  await figure.scrollIntoViewIfNeeded();
  await expect.poll(() => figure.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  await page.locator('[rel="next"]').click();
  await expect(page).toHaveURL(/\/practice\/plan\/$/);
  await page.locator('[rel="prev"]').click();
  await expect(page).toHaveURL(/\/practice\/prepare-materials\/$/);

  for (const [path, alt] of [
    ['prototype', /借用审批.*原型画板/],
    ['spec-and-review', /纯黑 Interaction 说明板/],
  ] as const) {
    await page.goto(`practice/${path}/`);
    const screenshot = page.getByRole('img', { name: alt });
    await screenshot.scrollIntoViewIfNeeded();
    await expect.poll(() => screenshot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test('mobile drawer, wide table scroll, and zero horizontal overflow', async ({ page }) => {
    await page.goto('./');
    const nav = page.getByRole('navigation', { name: '站点导航' });
    const menu = page.getByRole('button', { name: '菜单' });
    await page.evaluate(() => window.scrollTo(0, 600));
    const beforeOpening = await page.evaluate(() => window.scrollY);
    expect(beforeOpening).toBeGreaterThan(0);
    expect((await page.getByRole('banner').boundingBox())?.y).toBe(0);
    await expect(nav).toBeHidden();
    const toggle = (await menu.boundingBox())!;
    await page.touchscreen.tap(toggle.x + toggle.width / 2, toggle.y + toggle.height / 2);
    await expect(nav).toBeVisible();
    expect(await page.evaluate(() => window.scrollY)).toBe(beforeOpening);
    await nav.getByRole('link', { name: '实战', exact: true }).tap();
    await expect(page).toHaveURL(/\/practice\/$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

    await page.goto('practice/install-skills/');
    const table = page.locator('main .navy-table-wrap').first();
    await expect(table).toBeVisible();
    expect(await table.evaluate((el) => el.scrollWidth)).toBeGreaterThan(await table.evaluate((el) => el.clientWidth));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });
});

test.describe('without JavaScript', () => {
  test.use({ viewport: { width: 320, height: 720 }, javaScriptEnabled: false });

  test('core sections remain reachable at 320px without JS', async ({ page }) => {
    await page.goto('./');
    const nav = page.getByRole('navigation', { name: '站点导航' });
    await expect(nav.getByRole('link', { name: '简介' })).toBeVisible();
    await page.getByRole('main').getByRole('link', { name: '开始', exact: true }).click();
    await expect(page).toHaveURL(/\/intro\/$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });

  test('old document URLs open the new guide without JS', async ({ page }) => {
    await page.goto('docs/platforms.html');
    await expect(page).toHaveURL('practice/install-skills/');
    await expect(page.getByRole('heading', { level: 1, name: '安装 skill' })).toBeVisible();
  });

  test('FAQ topics and answers work on mobile without JS', async ({ page }) => {
    await page.goto('tips/');
    const topics = page.getByRole('navigation', { name: '本页目录' });
    await expect(topics.getByRole('link')).toHaveCount(4);

    await topics.getByRole('link', { name: '常见问题', exact: true }).click();
    await expect(page).toHaveURL('tips/#faq');
    const banner = (await page.getByRole('banner').boundingBox())!;
    expect(banner.y).toBe(0);
    expect((await page.locator(':target').boundingBox())?.y).toBeGreaterThanOrEqual(banner.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.getByRole('article').getByRole('link', { name: '测试连接', exact: true }).click();
    await expect(page).toHaveURL('setup/connect-figma/#test-connection');
    await expect(page.locator(':target')).toHaveText('测试连接');
  });
});
