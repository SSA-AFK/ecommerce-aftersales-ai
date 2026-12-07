import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer-core');

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const URL = 'http://127.0.0.1:8765/index.html';
const OUT_DIR = path.resolve('public/screens');
const COORDS_OUT = path.resolve('src/cursorCoords.json');
fs.mkdirSync(OUT_DIR, { recursive: true });

const W = 1440;
const H = 900;

async function getCenterRatio(page, selector) {
  const rect = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    el.scrollIntoView({ block: 'center', inline: 'nearest' });
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, selector);
  if (!rect) return { x: 0.5, y: 0.5 };
  return { x: +(rect.x / W).toFixed(4), y: +(rect.y / H).toFixed(4) };
}

async function safeClick(page, selector) {
  await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error('Selector not found: ' + sel);
    el.scrollIntoView({ block: 'center', inline: 'nearest' });
    el.click();
  }, selector);
}
async function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox', '--lang=zh-CN'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 2 });

  // Fresh state
  await page.goto(URL, { waitUntil: 'networkidle0' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle0' });
  await wait(500);

  const coords = {};

  // 01: Dashboard
  await page.screenshot({ path: path.join(OUT_DIR, '01-dashboard.png') });
  console.log('Captured 01-dashboard.png');

  // Switch to Workbench -> Ticket 1 (林女士 R1)
  await page.click('#primary-nav button[data-action="view"][data-view="workbench"]');
  await wait(450);
  // Ensure 工单详情 is open
  const isCaseOpen = await page.evaluate(() => {
    const el = document.getElementById('open-case');
    return el && el.getAttribute('aria-expanded') === 'true';
  });
  if (!isCaseOpen) {
    await page.click('#open-case');
    await wait(350);
  }
  await page.screenshot({ path: path.join(OUT_DIR, '02-r1-detail.png') });
  console.log('Captured 02-r1-detail.png');

  // Measure refund button & register button
  coords.refundBtn = await getCenterRatio(page, 'button[data-action="refund"]');
  coords.registerBtn = await getCenterRatio(page, 'button[data-action="open-register"]');

  // Perform 售后登记 first so it shows in done state
  await page.click('button[data-action="open-register"]');
  await wait(250);
  await page.type('#register-note', '已核验顺丰签收轨迹与杯柄断裂实拍，同步向物流发起破损理赔');
  await page.click('#register-dialog button[value="confirm"]');
  await wait(350);

  // Open Refund dialog
  await page.click('button[data-action="refund"]');
  await wait(300);
  coords.refundConfirmBtn = await getCenterRatio(page, '#refund-dialog button[value="confirm"]');
  await page.screenshot({ path: path.join(OUT_DIR, '03-r1-refund-dialog.png') });
  console.log('Captured 03-r1-refund-dialog.png');

  // Confirm Refund
  await page.click('#refund-dialog button[value="confirm"]');
  await wait(450);
  await page.screenshot({ path: path.join(OUT_DIR, '04-r1-done.png') });
  console.log('Captured 04-r1-done.png');

  // Switch to Ticket 2 (周先生 R2 缺图)
  await page.click('button[data-action="select"][data-id="SH-1205-023"]');
  await wait(400);
  coords.useDraftBtn = await getCenterRatio(page, 'button[data-action="use-draft"]');
  await page.screenshot({ path: path.join(OUT_DIR, '05-r2-before.png') });
  console.log('Captured 05-r2-before.png');

  // Click use-draft so draft fills composer
  await page.click('button[data-action="use-draft"]');
  await wait(350);
  await page.screenshot({ path: path.join(OUT_DIR, '05-r2-draft.png') });
  console.log('Captured 05-r2-draft.png');

  // Switch right panel to 知识库问答 and trigger starter question
  coords.kbTabBtn = await getCenterRatio(page, '#tab-kb');
  await page.click('#tab-kb');
  await wait(350);
  await page.click('button[data-action="kb-ask"]');
  await wait(2200); // wait for streaming to finish
  await page.screenshot({ path: path.join(OUT_DIR, '06-r2-kb.png') });
  console.log('Captured 06-r2-kb.png');

  // Switch back to case tab and select Ticket 3 (陈女士 R3 未签收外箱压瘪)
  await page.click('#tab-case');
  await wait(300);
  await page.click('button[data-action="select"][data-id="SH-1205-031"]');
  await wait(450);
  coords.escalateBtn = await getCenterRatio(page, 'button[data-action="escalate"]');
  await page.screenshot({ path: path.join(OUT_DIR, '07-r3-intercept.png') });
  console.log('Captured 07-r3-intercept.png');

  // Switch to 商品中心 (Products)
  await page.click('#primary-nav button[data-action="view"][data-view="products"]');
  await wait(500);
  coords.potDetailBtn = await getCenterRatio(page, 'button[data-action="open-product-detail"][data-product-id="SKU-POT-01"]');
  await page.screenshot({ path: path.join(OUT_DIR, '08-products-grid.png') });
  console.log('Captured 08-products-grid.png');

  // Open 高硼硅玻璃滤茶壶 detail drawer (600ml ¥129)
  await safeClick(page, 'button[data-action="open-product-detail"][data-product-id="SKU-POT-01"]');
  await wait(450);
  coords.sku900Btn = await getCenterRatio(page, 'button[data-action="select-variant"][data-sku="SKU-POT-01-900"]');
  await page.screenshot({ path: path.join(OUT_DIR, '09-product-sku-600.png') });
  console.log('Captured 09-product-sku-600.png');

  // Switch to 900ml ¥159
  await safeClick(page, 'button[data-action="select-variant"][data-sku="SKU-POT-01-900"]');
  await wait(350);
  await page.screenshot({ path: path.join(OUT_DIR, '10-product-sku-900.png') });
  console.log('Captured 10-product-sku-900.png');

  fs.writeFileSync(COORDS_OUT, JSON.stringify(coords, null, 2), 'utf8');
  console.log('Saved cursorCoords.json:', coords);

  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
