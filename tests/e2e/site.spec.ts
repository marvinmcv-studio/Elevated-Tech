import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/", "/work/", "/work/websites/", "/work/stores/", "/work/ai/", "/work/apps/", "/work/systems/", "/process/", "/book/"];

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

for (const path of PAGES) {
  test(`${path} renders cleanly`, async ({ page }) => {
    const errors = watchErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "horizontal overflow in px").toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("work tabs switch panels", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tablist", { name: "Pick what you need" }).getByRole("tab");
  await expect(tabs.first()).toBeVisible();
  const second = tabs.nth(1);
  await second.click();
  await expect(second).toHaveAttribute("aria-selected", "true");
  const panel = await second.getAttribute("aria-controls");
  await expect(page.locator(`#${panel}`)).toBeVisible();
});

test("AI receptionist opens and answers offline", async ({ page }) => {
  await page.route("**/api/assistant/", (r) => r.fulfill({ status: 503, body: "" }));
  await page.goto("/");
  await page.getByRole("button", { name: "Ask our AI receptionist" }).click();
  const dialog = page.getByRole("dialog", { name: "AI receptionist" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("textbox").fill("How much is a website?");
  await dialog.getByRole("button", { name: "Send" }).click();
  await expect(dialog.locator("[aria-live]")).toContainText(/US\$|price/i);
});

test("booking flow submits (stubbed)", async ({ page }) => {
  let body: Record<string, unknown> | null = null;
  await page.route("**/api/book/", async (r) => {
    if (r.request().method() === "POST") {
      body = r.request().postDataJSON();
      await r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true }) });
    } else await r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ taken: [] }) });
  });
  await page.goto("/book/");
  await page.getByRole("radiogroup", { name: "Day" }).getByRole("radio").first().click();
  await page.getByRole("radiogroup", { name: "Time" }).getByRole("radio").first().click();
  await page.locator('input[name="name"]').fill("Test Person");
  await page.locator('input[name="email"]').fill("test@example.com");
  await page.getByRole("button", { name: /Book my free call/ }).click();
  await expect(page.getByRole("status")).toBeVisible();
  expect(body).not.toBeNull();
  expect(body!.name).toBe("Test Person");
});

test("legacy URLs redirect", async ({ request }) => {
  for (const [from, to] of [
    ["/es/", "/"],
    ["/es/contacto/", "/book/"],
    ["/es/proyectos/firu-walk/", "/work/apps/#firuwalk"],
  ]) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers().location, from).toContain(to.split("#")[0]);
  }
});
