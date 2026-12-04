// Captures the Fribourg-Gottéron match programme (../S5/EvalOptPro/match-digital-gotteron, built
// with `npx vite build --outDir <dist>`) at phone size, for the case study's mock-ups.
//   node scripts/mockups/capture-gotteron.mjs <dist> <outDir>
// Each shot: a phase page (avant / pendant / apres), scrolled to a rubric or left at the top.
import { chromium } from '/Users/lucaleone/Desktop/PROG/MockupLab/node_modules/playwright/index.mjs';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const [, , DIST, outDir] = process.argv;
const types = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.html': 'text/html', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.otf': 'font/otf', '.ttf': 'font/ttf' };
const server = createServer((req, res) => {
  let f = join(DIST, decodeURIComponent(req.url.split('?')[0]));
  // single-page app: every unknown address serves index.html
  if (!existsSync(f) || statSync(f).isDirectory()) f = join(DIST, 'index.html');
  res.writeHead(200, { 'content-type': types[extname(f)] || 'application/octet-stream' });
  res.end(readFileSync(f));
}).listen(4790);

const SHOTS = [
  ['avant-haut', '/avant', null],
  ['avant-equipe', '/avant', 'team'],
  ['avant-apercu', '/avant', 'preview'],
  ['pendant-haut', '/pendant', null],
  ['pendant-classement', '/pendant', 'standings'],
  ['pendant-regles', '/pendant', 'rules'],
  ['pendant-quiz', '/pendant', 'quiz'],
  ['pendant-concours', '/pendant', 'contest'],
  ['apres-haut', '/apres', null],
  ['apres-chiffres', '/apres', 'keyfacts'],
  ['apres-retour', '/apres', 'gohome'],
];

const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce', locale: 'fr-CH' });
const page = await ctx.newPage();
page.on('pageerror', (e) => console.log('pageerror', e.message));
for (const [name, path, rubric] of SHOTS) {
  await page.goto('http://localhost:4790' + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  if (rubric) {
    const ok = await page.evaluate((id) => {
      const el = document.getElementById(id) ?? document.querySelector(`[data-rubric="${id}"]`);
      if (!el) return false;
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 8);
      return true;
    }, rubric);
    if (!ok) console.log('missing rubric', rubric);
  } else await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${outDir}/${name}.png` });
  console.log(name);
}
// The sponsor dashboard, on a desktop
const desk = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce', locale: 'fr-CH' });
await desk.goto('http://localhost:4790/dashboard', { waitUntil: 'networkidle' });
await desk.waitForTimeout(1500);
await desk.screenshot({ path: `${outDir}/dashboard.png` });
console.log('dashboard');
await browser.close();
server.close();
