import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests against the production build:
 *   npm run build && npm run test:e2e
 * Set E2E_BASE_URL to test a deployed site instead (no local server is started then).
 */
const PORT = 3100;
const external = process.env.E2E_BASE_URL;
const chrome = devices["Desktop Chrome"];

const sizes = [
  { name: "phone-360", width: 360, height: 740, mobile: true },
  { name: "phone-390", width: 390, height: 844, mobile: true },
  { name: "tablet-768", width: 768, height: 1024, mobile: true },
  { name: "laptop-1024", width: 1024, height: 768, mobile: false },
  { name: "desktop-1440", width: 1440, height: 900, mobile: false },
];

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: external || `http://localhost:${PORT}`, trace: "off" },
  projects: sizes.map((s) => ({
    name: s.name,
    use: { ...chrome, viewport: { width: s.width, height: s.height }, isMobile: s.mobile, hasTouch: s.mobile },
  })),
  webServer: external
    ? undefined
    : { command: `npm run start -- -p ${PORT}`, port: PORT, reuseExistingServer: true, timeout: 60_000 },
});
