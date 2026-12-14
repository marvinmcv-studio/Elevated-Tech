/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * Long project screenshots for the animated thumbnails (ProjectThumb scrolls through them).
 * Captures the top 4 screens of each live desktop site at 1440 px wide and saves
 *   public/projects/<key>-long.webp   (720 px wide)
 * then records the sizes in src/content/longshots.json. Sites that are down (e.g. Vercel's
 * "Deployment Paused" page, HTTP 402) are skipped, so their thumbnails keep the static pan.
 *
 *   npm run build   # not needed; this only reads portfolio.ts through tsx
 *   node scripts/longshots.cjs [key …]
 */
const { chromium } = require("playwright");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const listJson = execFileSync(
  "npx",
  ["tsx", "-e", 'import {projects} from "./src/content/portfolio"; console.log(JSON.stringify(projects.filter(p=>p.cover.device!=="phone").map(p=>({key:p.key,url:p.url}))))'],
  { cwd: root, encoding: "utf8" },
);
const only = process.argv.slice(2);
const list = JSON.parse(listJson).filter((p) => !only.length || only.includes(p.key));
const outDir = path.join(root, "public/projects");
const manifestPath = path.join(root, "src/content/longshots.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "es-BO" });
  for (const p of list) {
    const page = await ctx.newPage();
    try {
      const res = await page.goto(p.url, { waitUntil: "networkidle", timeout: 45000 });
      if (!res || res.status() >= 400) throw new Error(`HTTP ${res && res.status()}`);
      await page.waitForTimeout(1500);
      for (let y = 0; y <= 3600; y += 450) {
        await page.evaluate((v) => window.scrollTo(0, v), y);
        await page.waitForTimeout(220);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(900);
      const h = await page.evaluate(() => Math.min(document.documentElement.scrollHeight, 3600));
      if (h < 1800) throw new Error(`page only ${h}px tall`);
      const png = await page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: 1440, height: h } });
      const file = path.join(outDir, `${p.key}-long.webp`);
      const info = await sharp(png).resize({ width: 720 }).webp({ quality: 68, effort: 6 }).toFile(file);
      manifest[p.key] = [info.width, info.height];
      console.log("ok  ", p.key, `${info.width}×${info.height}`);
    } catch (e) {
      console.log("skip", p.key, String(e.message || e).slice(0, 100));
    }
    await page.close();
  }
  await browser.close();
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
})();
