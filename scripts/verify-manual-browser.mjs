import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = process.env.KROFN_QA_URL || "http://127.0.0.1:4173";
const output = process.env.KROFN_QA_OUTPUT;
if (output) await mkdir(output, { recursive: true });

const widths = [320, 390, 768, 1024, 1440, 1920];
const cases = ["SIRIUS", "Ланиакея", "Karataeva"];
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || undefined,
  args: ["--no-sandbox"],
});
const results = [];
const snapshot = async (page, name) => {
  if (output) await page.screenshot({ path: join(output, name + ".png"), animations: "disabled" });
};
try {
  for (const width of widths) {
    const height = width === 320 ? 568 : width < 600 ? 844 : 950;
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce", deviceScaleFactor: 1 });
    const errors = [];
    const images = [];
    const scripts = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", req => {
      if (req.resourceType() === "image") images.push(req.url());
      if (req.resourceType() === "script") scripts.push(req.url());
    });
    try {
      await page.goto(base, { waitUntil: "domcontentloaded" });
      await page.locator("h1").waitFor();
      await page.evaluate(async () => { await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2200))]); });
      assert.equal(await page.locator("html").getAttribute("lang"), "ru");
      assert.equal(await page.locator("body").getAttribute("data-route"), "manual");
      assert.equal(await page.locator(".app-shell,.ambient,.page-work").count(), 0);
      assert.equal(await page.evaluate(() => getComputedStyle(document.body, "::before").display), "none");
      assert.equal(scripts.filter(url => url.includes("LegacyPortfolio")).length, 0);
      assert.equal(images.filter(url => /karataeva-|laniakea-|sirius-art-2x/.test(url)).length, 0, "inactive or full images requested before interaction");
      const assertNoOverflow = async () => {
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "horizontal overflow at " + width);
      };
      await assertNoOverflow();
      await snapshot(page, width + "-hero");
      await page.locator("header nav a[href='#cases']").click();
      await page.waitForFunction(() => {
        const actual = document.getElementById("cases").getBoundingClientRect().top;
        const header = document.querySelector(".mast").getBoundingClientRect().bottom;
        return actual >= header - 3 && actual <= header + 20;
      }, undefined, { timeout: 5000 });
      assert.equal(await page.evaluate(() => location.hash), "#cases");
      for (let index = 0; index < cases.length; index++) {
        const name = cases[index];
        const control = page.getByRole("tab", { name });
        await control.click();
        assert.equal(await control.getAttribute("aria-selected"), "true");
        const panel = page.getByRole("tabpanel", { name, exact: true });
        await panel.locator("img").waitFor();
        await panel.locator("img").evaluate(img => img.decode());
        await assertNoOverflow();
        await snapshot(page, width + "-case-" + (index + 1));
      }
      const karataeva = page.getByRole("tab", { name: "Karataeva" });
      await karataeva.press("ArrowRight");
      assert.equal(await page.getByRole("tab", { name: "SIRIUS" }).getAttribute("aria-selected"), "true");
      const full = page.getByRole("button", { name: "Полный кадр" });
      const caseResponse = page.waitForResponse(resp => /sirius-art-2x-sharp/.test(resp.url()));
      await full.click();
      await page.getByRole("dialog").locator("img").evaluate(img => img.decode());
      assert.equal((await caseResponse).status(), 200);
      await page.keyboard.press("Escape");
      assert.equal(await page.getByRole("dialog").count(), 0);
      assert.equal(await full.evaluate(el => document.activeElement === el), true);
      await page.locator("header nav a[href='#collab']").click();
      await page.waitForFunction(() => location.hash === "#collab");
      await page.locator("#collab a[href='https://t.me/krofn_dev']").first().waitFor();
      await assertNoOverflow();
      await snapshot(page, width + "-collaboration");
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      assert.ok(await page.locator(".mast").isVisible());
      assert.ok(await page.locator(".mast").boundingBox().then(box => box && box.y >= -2));
      assert.deepEqual(errors, []);
      const transfers = await page.evaluate(() => performance.getEntriesByType("resource")
        .filter(ent => ent.name.startsWith(location.origin))
        .map(ent => ({ resource: new URL(ent.name).pathname, encodedBytes: ent.encodedBodySize })));
      results.push({ width, cases: cases.length, requests: transfers });
    } finally { await page.close(); }
  }
  for (const [path, selector] of [["/work/", ".page-work"], ["/creative/", ".page-creative"], ["/does-not-exist", ".not-found"]]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    try {
      await page.goto(base + path, { waitUntil: "domcontentloaded" });
      await page.locator(selector).waitFor();
      assert.equal(await page.locator(".manual-root").count(), 0);
      results.push({ path, passes: true });
    } finally { await page.close(); }
  }
  const nav = await browser.newPage({ reducedMotion: "reduce" });
  try {
    await nav.goto(base);
    await nav.locator("footer a[href='/work']").click();
    await nav.waitForURL("**/work");
    await nav.locator(".page-work").waitFor();
    await nav.goBack();
    await nav.locator(".manual-root").waitFor();
    assert.equal(await nav.locator("body").getAttribute("data-route"), "manual");
    assert.equal(await nav.locator(".app-shell").count(), 0);
    results.push({ path: "/ → /work → /", passes: true });
  } finally { await nav.close(); }
  if (output) await writeFile(join(output, "browser-qa.json"), JSON.stringify(results, null, 2));
  console.log("PASS: 18 case states, 6 viewport widths, anchors, keyboard, media dialog, legacy routes and request isolation");
} finally { await browser.close(); }
