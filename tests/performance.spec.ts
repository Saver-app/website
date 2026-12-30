import { expect, test } from "@playwright/test";

/*
  Another host costs a visitor on a slow phone about a second before anything
  shows, and the privacy policy says fonts and icons come from this site.
*/
test("pages load nothing from another host", async ({ page, baseURL }) => {
  const host = new URL(baseURL ?? "").host;
  const others: string[] = [];
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith("http") && url.host !== host) {
      others.push(request.url());
    }
  });

  for (const path of ["/", "/download", "/to-do-list", "/privacy"]) {
    await page.goto(path, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
  }

  expect(others).toEqual([]);
});

test("the first paint waits for no style sheet", async ({ request }) => {
  for (const path of ["/", "/to-do-list"]) {
    const html = await (await request.get(path)).text();
    expect(html, `${path} styles`).toContain("<style");
    expect(html.match(/<link[^>]*rel="stylesheet"[^>]*>/g) ?? [], path).toEqual(
      [],
    );
  }
});

test("the icons are drawn with the site's own font", async ({ page }) => {
  await page.goto("/");

  const icon = page.locator("#platforms .material-symbols-rounded").first();
  await icon.scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);

  const loaded = await page.evaluate(() =>
    [...document.fonts].some(
      (font) =>
        font.family.replaceAll('"', "") === "Saver Icons" &&
        font.status === "loaded",
    ),
  );
  expect(loaded).toBe(true);

  /* A square: without its glyph an icon would be as wide as its name. */
  const box = await icon.boundingBox();
  expect(Math.abs((box?.width ?? 0) - (box?.height ?? 1))).toBeLessThan(1);
});
