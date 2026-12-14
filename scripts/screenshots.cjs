/* eslint-disable @typescript-eslint/no-require-imports -- plain Node script run outside the app */
/**
 * Captures a screenshot of every live project in src/content/kb.ts (PROJECTS):
 *   public/assets/work/<slug>-sm.webp   1440×900 viewport, saved 1200px wide
 *   public/assets/work/<slug>-xs.webp   same shot, saved 480px wide
 * and writes src/content/shots.json (the slugs that have a shot). Projects without one get a
 * typographic cover.
 *
 * Runs in GitHub Actions (.github/workflows/screenshots.yml). Locally:
 *   npm i --no-save sharp && node scripts/screenshots.cjs [slug…]
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const sharp = require("sharp");

const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "src/content/kb.ts"), "utf8");
const all = [...src.matchAll(/\n  "?([a-z0-9-]+)"?: \{\n    name: "[^"]+",\n    sector: "[^"]*",\n    url: "([^"]+)"/g)].map((m) => ({ key: m[1], url: m[2] }));
const only = process.argv.slice(2);
const list = only.length ? all.filter((p) => only.includes(p.key)) : all;

const outDir = path.join(root, "public/assets/work");
const manifestPath = path.join(root, "src/content/shots.json");
fs.mkdirSync(outDir, { recursive: true });
const manifest = new Set(fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, "utf8")) : []);

(async () => {
  const browser = await chromium.launch();
  let failures = 0;
  for (const p of list) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "es-BO" });
    const page = await ctx.newPage();
    try {
      const res = await page.goto(p.url, { waitUntil: "networkidle", timeout: 45000 }).catch(() => null);
      if (res && res.status() >= 400) throw new Error(`HTTP ${res.status()}`);
      await page.waitForTimeout(3500);
      await page.evaluate(() => window.scrollTo(0, 0));
      const png = await page.screenshot({ type: "png" });
      await sharp(png).resize({ width: 1200 }).webp({ quality: 74, effort: 6 }).toFile(path.join(outDir, `${p.key}-sm.webp`));
      await sharp(png).resize({ width: 480 }).webp({ quality: 70, effort: 6 }).toFile(path.join(outDir, `${p.key}-xs.webp`));
      manifest.add(p.key);
      console.log("✓", p.key);
    } catch (e) {
      failures++;
      console.warn("✗", p.key, e.message);
    }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(manifestPath, JSON.stringify([...manifest].sort(), null, 2) + "\n");
  console.log(`${list.length - failures}/${list.length} captured`);
})();
