// Visual parity check between the Angular build and the React build.
// Usage: node scripts/compare.mjs <angularDistDir> <reactDistDir> <outputDir>
import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import pixelmatch from 'pixelmatch';
import { chromium } from 'playwright-core';
import { PNG } from 'pngjs';

const [angularDir, reactDir, outDir] = process.argv.slice(2);
if (!outDir) throw new Error('Usage: compare.mjs <angularDist> <reactDist> <outputDir>');
mkdirSync(outDir, { recursive: true });

const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const serve = (dir) =>
  new Promise((resolve) => {
    const server = createServer((req, res) => {
      let file = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
      if (!existsSync(file) || statSync(file).isDirectory()) file = path.join(dir, 'index.html');
      res.setHeader('Content-Type', TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream');
      createReadStream(file).pipe(res);
    }).listen(0, '127.0.0.1', () => resolve({ server, url: `http://127.0.0.1:${server.address().port}/` }));
  });

const PROPS = ['display', 'position', 'color', 'background-color', 'background-image', 'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-align', 'margin', 'padding', 'border', 'border-radius', 'box-shadow', 'opacity', 'transform', 'z-index', 'animation-duration', 'transition'];

const settle = async (page) => {
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 300) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    for (const animation of document.getAnimations()) {
      if (animation.effect.getTiming().iterations === Infinity) animation.cancel();
      else animation.finish();
    }
  });
  await page.waitForTimeout(400);
};

const snapshot = (page) =>
  page.evaluate((props) => {
    return [...document.querySelectorAll('app-root *, .swal2-container *')]
      .filter((el) => !el.closest('svg'))
      .map((el) => {
        const rect = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        const classes = [...el.classList].filter((c) => !/^(ng-|animate__)/.test(c)).sort().join('.');
        const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').replace(/\s+/g, ' ').trim();
        return {
          id: `${el.tagName.toLowerCase()}${classes ? `.${classes}` : ''}`,
          box: [rect.x, rect.y + window.scrollY, rect.width, rect.height].map(Math.round).join(','),
          text,
          ...Object.fromEntries(props.map((p) => [p, style.getPropertyValue(p).replace(/data-c-\w+_|_ngcontent-[\w-]+_/g, '').replaceAll(location.origin, '')])),
        };
      });
  }, PROPS);

const ROUTES = ['', 'services', 'services/1', 'services/6', 'services/9', 'about-us', 'faqs', 'contact-us'];
const VIEWPORTS = { desktop: [1366, 800], tablet: [820, 1000], mobile: [375, 812] };
const LANGS = ['EN', '中文', 'DE', 'FR'];

const ACTIONS = {
  'menu-open': { route: '', viewport: 'mobile', run: (p) => p.click('.menu-toggle-btn') },
  'faq-open': { route: 'faqs', viewport: 'desktop', run: async (p) => { await p.click('.faq-question >> nth=0'); await p.click('.faq-question >> nth=2'); } },
  'form-errors': { route: 'contact-us', viewport: 'desktop', run: async (p) => { await p.click('#name'); await p.fill('#email', 'bad'); await p.click('#message'); await p.click('#companyName'); } },
  'carousel-next': { route: 'about-us', viewport: 'desktop', run: (p) => p.click('.carousel-control-next') },
  'footer-toast': { route: 'faqs', viewport: 'desktop', run: (p) => p.click('.custom-subscribe-btn') },
  'card-hover': { route: 'services', viewport: 'desktop', run: (p) => p.hover('.service-card >> nth=1') },
  'nav-to-about': { route: '', viewport: 'desktop', run: (p) => p.click('.desktop-nav a >> nth=2') },
};

const cases = [];
for (const [viewport] of Object.entries(VIEWPORTS)) for (const route of ROUTES) for (const lang of LANGS) cases.push({ name: `${viewport}-${route.replace('/', '_') || 'home'}-${lang === '中文' ? 'ZH' : lang}`, viewport, route, lang });
for (const [name, action] of Object.entries(ACTIONS)) cases.push({ name, lang: 'EN', ...action });

const servers = [await serve(angularDir), await serve(reactDir)];
const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL ?? 'msedge' });

const capture = async (base, test) => {
  const [width, height] = VIEWPORTS[test.viewport];
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  // The embedded map is third party and never renders identically twice.
  await page.route(/google|gstatic/, (route) => route.abort());
  await page.goto(`${base}#/${test.route}`);
  await page.waitForSelector('.footer-bottom');
  await page.waitForTimeout(test.route === '' ? 1900 : 500);
  if (test.lang !== 'EN') {
    await page.click(`.lang-btn:text-is("${test.lang}")`, { timeout: 5000 }).catch(() => errors.push('no language button'));
    await page.waitForTimeout(300);
  }
  await page.evaluate(() => document.fonts.ready);
  await settle(page);
  if (test.run) {
    await test.run(page);
    await page.waitForTimeout(test.route === '' ? 800 : 500);
    if (test.name === 'nav-to-about') await settle(page);

    await page.waitForTimeout(700);
  }
  await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => null))));
  // A first full page shot fires any observer still pending, so the next one is stable.
  await page.screenshot({ fullPage: true });
  await page.waitForTimeout(1800);
  // Freeze every animation at its resting state so both shots are taken under the same conditions.
  await page.addStyleTag({ content: '*, *::before, *::after { animation: none !important; transition: none !important; }' });
  await page.waitForTimeout(500);
  const dom = await snapshot(page);
  const icons = await page.evaluate(() => [...document.fonts].filter((f) => f.family.includes('Font Awesome') && f.status === 'error').map((f) => f.family));
  errors.push(...icons);
  const toastBar = page.locator('.swal2-timer-progress-bar-container');
  const image = PNG.sync.read(await page.screenshot({ fullPage: true, mask: [toastBar] }));
  const title = await page.title();
  await context.close();
  return { dom, image, errors, title };
};

const report = [];
const queue = cases.filter((c) => !process.env.ONLY || c.name.includes(process.env.ONLY));
const worker = async () => {
  for (let test = queue.shift(); test; test = queue.shift()) {
    const [a, r] = [await capture(servers[0].url, test), await capture(servers[1].url, test)];
    const problems = [];
    if (a.title !== r.title) problems.push(`title: ${a.title} | ${r.title}`);
    if (r.errors.length) problems.push(`react errors: ${r.errors.join('; ')}`);
    if (a.dom.length !== r.dom.length) problems.push(`element count: ${a.dom.length} | ${r.dom.length}`);
    for (let i = 0; i < Math.max(a.dom.length, r.dom.length) && problems.length < 25; i += 1) {
      const x = a.dom[i] ?? {};
      const y = r.dom[i] ?? {};
      const diff = Object.keys({ ...x, ...y }).filter((k) => x[k] !== y[k]);
      if (diff.length) problems.push(`#${i} ${x.id} | ${y.id}: ${diff.map((k) => `${k}=[${x[k]}]→[${y[k]}]`).join(' ')}`);
    }
    let pixels = 'size';
    const { width, height } = a.image;
    if (width === r.image.width && height === r.image.height) {
      const delta = new PNG({ width, height });
      pixels = pixelmatch(a.image.data, r.image.data, delta.data, width, height, { threshold: 0.05 });
      if (pixels) writeFileSync(path.join(outDir, `${test.name}-diff.png`), PNG.sync.write(delta));
    } else problems.push(`page size: ${width}x${height} | ${r.image.width}x${r.image.height}`);
    if (pixels || problems.length) {
      writeFileSync(path.join(outDir, `${test.name}-angular.png`), PNG.sync.write(a.image));
      writeFileSync(path.join(outDir, `${test.name}-react.png`), PNG.sync.write(r.image));
    }
    report.push({ name: test.name, pixels, problems });
  }
};
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
servers.forEach(({ server }) => server.close());

report.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
const failed = report.filter((r) => r.pixels !== 0 || r.problems.length);
console.log(`${report.length - failed.length}/${report.length} identical`);
for (const f of failed) console.log(`${f.name}: pixels=${f.pixels}\n  ${f.problems.slice(0, 5).join('\n  ')}`);
