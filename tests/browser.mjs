import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, extname, sep } from "node:path";
import { chromium } from "playwright-core";

const root = resolve("dist");
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
};
const server = createServer(async (request, response) => {
  try {
    const route = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
    const path = resolve(root, "." + (route === "/" ? "/index.html" : route));
    if (!path.startsWith(root + sep)) throw Error("Invalid path");
    const file = await readFile(path);
    response
      .writeHead(200, {
        "Content-Type": types[extname(path)] || "application/octet-stream",
      })
      .end(file);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const base = "http://127.0.0.1:" + server.address().port;
const executablePath = [
  process.env.CHROMIUM_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/chromium",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
let browser;
try {
  browser = await chromium.launch({ executablePath, headless: true });
  const context = await browser.newContext({
    reducedMotion: "reduce",
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  await mkdir("qa", { recursive: true });
  for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    await page.goto(base);
    await page.evaluate(() => document.fonts.ready);
    assert(await page.locator("h1").isVisible());
    const cards = page.locator(".skill-flip-card");
    assert.equal(await cards.count(), 5);
    for (const card of await cards.all()) {
      await card.scrollIntoViewIfNeeded();
      await page.mouse.move(0, 0);
      if (width <= 760) {
        await page.waitForFunction(
          (el) => el.dataset.flipped === "true",
          await card.elementHandle(),
        );
        await card.focus();
        await page.keyboard.press("Enter");
        assert.equal(await card.getAttribute("aria-expanded"), "false");
      } else {
        await card.hover();
        assert.equal(await card.getAttribute("aria-expanded"), "true");
        await page.mouse.move(0, 0);
        await card.focus();
      }
      await page.keyboard.press("Enter");
      assert.equal(await card.getAttribute("aria-expanded"), "true");
      assert((await card.locator(".skill-card-row").count()) >= 3);
      assert(
        await card
          .locator(".skill-card-back")
          .evaluate((el) => el.scrollHeight <= el.clientHeight + 1),
      );
      await page.keyboard.press("Escape");
      assert.equal(await card.getAttribute("aria-expanded"), "false");
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "Page overflow at " + width,
    );
    if (width === 390 || width === 1440) {
      const device = width === 390 ? "mobile" : "desktop";
      await page.screenshot({ path: "qa/" + device + ".png" });
      await page.locator("#skills").screenshot({
        style: ".site-header{visibility:hidden}",
        path: "qa/" + device + "-skills.png",
      });
      await page.locator("#learning").screenshot({
        style: ".site-header{visibility:hidden}",
        path: "qa/" + device + "-learning.png",
      });
      await page.locator("#work").screenshot({
        style: ".site-header{visibility:hidden}",
        path: "qa/" + device + "-work.png",
      });
    }
    for (const [i, feature] of (
      await page.locator(".ag-panel").all()
    ).entries()) {
      await feature.click();
      const opener = page.locator(".gallery-summary button");
      await opener.focus();
      await page.keyboard.press("Enter");
      assert(await page.locator("dialog").isVisible());
      assert(
        await page
          .locator("dialog")
          .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
        "Dialog overflow " + width + " " + i,
      );
      for (const img of await page.locator("dialog img").all()) {
        await img.scrollIntoViewIfNeeded();
        await img.evaluate((el) => el.decode());
      }
      await page.keyboard.press("Escape");
      assert(!(await page.locator("dialog").isVisible()));
      assert(
        await opener.evaluate((el) => document.activeElement === el),
        "Focus did not return",
      );
    }
    console.log(width + "px — layout and four project views passed");
  }
  await page.mouse.move(0, 0);
  await page.goto(base);
  await page.locator(".ag-panel").first().focus();
  await page.locator(".gallery-summary button").focus();
  await page.keyboard.press("Enter");
  await page
    .locator("#project-title")
    .filter({ hasText: "NeuroSite AI" })
    .waitFor();
  await page.locator(".next-project").click();
  await page.locator("#project-title").filter({ hasText: "Memento" }).waitFor();
  await page
    .getByRole("button", { name: "Close project", exact: true })
    .click();
  await page.locator(".ag-panel").first().focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(
    await page.locator(".ag-panel").nth(1).getAttribute("aria-pressed"),
    "true",
  );
  await page
    .locator(".gallery-summary h3")
    .filter({ hasText: "Memento" })
    .waitFor();
  assert.equal(await page.locator("#playground").count(), 0);
  await page
    .locator("#about .about-portrait img")
    .evaluate((image) => image.decode());
  assert(await page.locator(".cursor-grid__canvas").isVisible());
  await page.getByRole("button", { name: "Copy email address" }).click();
  await page
    .getByRole("status")
    .filter({ hasText: "Email copied to clipboard." })
    .waitFor();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    "mouryasanjana1001@gmail.com",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: /Menu/ }).click();
  await page.locator("#main-nav a").first().focus();
  await page.keyboard.press("Escape");
  assert.equal(
    await page.locator(".menu-toggle").getAttribute("aria-expanded"),
    "false",
  );
  await page.locator(".menu-toggle").click();
  await page.locator("#main-nav").getByText("About", { exact: true }).click();
  assert.equal(new URL(page.url()).hash, "#about");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(base);
  await page.mouse.move(0, 0);
  const canvas = page.locator(".cursor-grid__canvas");
  await page.evaluate(() => document.fonts.ready);
  const before = await canvas.screenshot();
  await page.mouse.move(580, 320);
  await page.waitForTimeout(150);
  const after = await canvas.screenshot();
  assert(!before.equals(after), "Cursor grid did not react to the pointer");
  await page.locator(".ag-panel").nth(2).hover();
  await page.waitForTimeout(700);
  assert.equal(
    await page.locator(".ag-panel").nth(2).getAttribute("aria-pressed"),
    "true",
  );
  assert.deepEqual(errors, []);
  const firstCard = page.locator(".skill-flip-card").first();
  await firstCard.hover({ position: { x: 50, y: 70 } });
  assert.equal(await firstCard.getAttribute("aria-expanded"), "true");
  assert.notEqual(
    await firstCard.evaluate((el) => el.style.getPropertyValue("--tilt-x")),
    "0deg",
  );
  await page.waitForTimeout(700);
  await page.locator("#skills").screenshot({
    style: ".site-header{visibility:hidden}",
    path: "qa/desktop-skills-flipped.png",
  });
  const touchContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "no-preference",
  });
  const touchPage = await touchContext.newPage();
  await touchPage.goto(base);
  await touchPage.evaluate(() => {
    window.flipEvents = [];
    const observer = new MutationObserver((records) => {
      for (const record of records)
        if (record.target.dataset.flipped === "true")
          window.flipEvents.push(performance.now());
    });
    document.querySelectorAll(".skill-flip-card").forEach((card) =>
      observer.observe(card, {
        attributes: true,
        attributeFilter: ["data-flipped"],
      }),
    );
    document
      .querySelector(".skill-card-grid")
      .scrollIntoView({ behavior: "instant", block: "start" });
  });
  await touchPage.waitForFunction(
    () =>
      document.querySelectorAll(".skill-flip-card[data-flipped=true]").length >=
      2,
  );
  const flipTimes = await touchPage.evaluate(() => window.flipEvents);
  assert(
    flipTimes[1] - flipTimes[0] > 80,
    "Mobile cards must reveal one after another",
  );
  const touchCard = touchPage.locator(".skill-flip-card").first();
  await touchCard.tap();
  assert.equal(await touchCard.getAttribute("aria-expanded"), "false");
  await touchCard.tap();
  assert.equal(await touchCard.getAttribute("aria-expanded"), "true");
  await touchPage.waitForTimeout(700);
  await touchPage.screenshot({ path: "qa/mobile-skills-flipped.png" });
  await touchContext.close();
  await page.goto(base);
  assert.equal(await page.locator("#about .about-education").count(), 1);
  await page
    .locator(".hero .portrait-composition img")
    .evaluate((image) => image.decode());
  const more = page.locator("#about .about-more");
  assert.equal(await page.locator("#about .about-text > p").count(), 2);
  assert.equal(await more.locator("p").first().isVisible(), false);
  await more.getByText("Read more", { exact: true }).click();
  for (const paragraph of await more.locator("p").all())
    assert(await paragraph.isVisible());
  await more.getByText("Read less", { exact: true }).click();
  assert.equal(await more.locator("p").first().isVisible(), false);
  const themeSwitch = page.getByRole("switch", { name: "Dark theme" });
  await themeSwitch.click();
  assert.equal(await themeSwitch.getAttribute("aria-checked"), "true");
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.screenshot({ path: "qa/desktop-dark.png" });
  await page.locator("#about").screenshot({
    style: ".site-header{visibility:hidden}",
    path: "qa/desktop-about-dark.png",
  });
  await themeSwitch.click();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  console.log(
    "Navigation, accordion, portrait, learning section, copy feedback and browser console checks passed.",
  );
} finally {
  await browser?.close();
  server.close();
}
