import { chromium } from "playwright";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const p = await b.newPage();
for (const width of [1440, 390, 820]) {
  await p.setViewportSize({ width, height: 900 });
  await p.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  await p.evaluate(() =>
    Promise.all(
      [...document.images]
        .filter((i) => i.getBoundingClientRect().top < 900)
        .map((i) => i.decode()),
    ),
  );
  await p.screenshot({ path: "/tmp/v" + width + ".png" });
  console.log(
    width,
    await p.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      paint: performance.getEntriesByType("paint").map((e) => e.startTime),
    })),
  );
}
await b.close();
