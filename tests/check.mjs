import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const baseURL = process.env.BASE_URL || "http://localhost:3000";
  const ctx = await browser.newContext({ baseURL, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const urls = [
    ...(await (await fetch(baseURL + "/sitemap.xml")).text()).matchAll(
      /<loc>[^/]+\/\/[^/]+([^<]+)<\/loc>/g,
    ),
  ].map((x) => x[1]);
  assert(urls.length >= 37);
  for (const width of [1440, 390, 768, 1024, 320]) {
    await p.setViewportSize({ width, height: 900 });
    for (const url of urls) {
      const r = await p.goto(url);
      assert.equal(r.status(), 200, url);
      await p.locator("h1").first().waitFor();
      if (url === "/") {
        await p.evaluate(() => document.fonts.ready);
        await p.screenshot({ path: "/tmp/home" + width + ".jpg" });
        await p.locator(".menu button").click();
        await p.locator(".menu nav").waitFor({ timeout: 3000 });
        await p.keyboard.press("Escape");
      }
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.push("overflow " + width + " " + url);
      if (width === 390) {
        for (const link of await p
          .locator("a")
          .evaluateAll((nodes) => nodes.map((a) => a.getAttribute("href"))))
          if (link.startsWith("/") && !urls.includes(link)) errors.push(link);
        if (url === "/contact")
          for (const href of [
            "tel:+919113051349",
            "https://wa.me/919113051349",
          ])
            assert(await p.locator('a[href="' + href + '"]').count());
        if (url === "/research") {
          await p.locator("input").fill("polyp");
          await p.waitForTimeout(200);
          assert.equal(await p.locator("article").count(), 1);
        }
        for (const summary of await p.locator("summary").all()) {
          await summary.focus();
          await p.keyboard.press("Enter");
          assert(await summary.evaluate((s) => s.parentNode.open));
        }
        if (
          [
            "/",
            "/research",
            "/contact",
            "/ayurveda",
            "/womens-health",
          ].includes(url)
        ) {
          const result = await new AxeBuilder({ page: p })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
            .analyze();
          for (const v of result.violations)
            errors.push([url, v.id, v.nodes[0].target]);
        }
      }
    }
    console.log(width, urls.length, "routes", errors.slice(0, 10));
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
