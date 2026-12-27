import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const ctx = await b.newContext({
    baseURL: process.env.BASE_URL || "http://localhost:3000",
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(60000);
  for (const width of [390, 820, 1440, 320, 768, 1024]) {
    await p.setViewportSize({ width, height: 900 });
    await p.goto("/");
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() =>
      Promise.all(
        [...document.images]
          .filter((i) => i.getBoundingClientRect().top < 900)
          .map((i) => i.decode()),
      ),
    );
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
    await p.screenshot({ path: "/tmp/final" + width + ".jpg" });
    console.log(width, "home OK");
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await p.emulateMedia({ reducedMotion: "reduce" });
  for (const path of [
    "/",
    "/research",
    "/contact",
    "/ayurveda",
    "/womens-health",
  ]) {
    await p.goto(path);
    await p.waitForLoadState("networkidle");
    const menu = p.getByRole("button", { name: "More navigation" });
    await menu.focus();
    await p.keyboard.press("Enter");
    await p.locator(".menu nav").waitFor();
    await p.keyboard.press("Tab");
    await p.keyboard.press("Escape");
    assert(await menu.evaluate((e) => e === document.activeElement));
    const scan = await new AxeBuilder({ page: p })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    console.log(
      path,
      scan.violations.map((v) => v.id),
    );
    assert.equal(scan.violations.length, 0);
  }
  await p.goto("/mobile.html");
  await p.frameLocator("iframe").locator("h1").waitFor();
  console.log("mobile iframe OK");
} finally {
  await b.close();
}
