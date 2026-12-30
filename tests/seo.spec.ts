import { expect, test } from "@playwright/test";

const SITE_URL = "https://saver-app.com";

const PAGES = [
  "/",
  "/download",
  "/to-do-list",
  "/bookmark-manager",
  "/habit-tracker",
  "/discord-bot",
  "/remarkable",
  "/support",
  "/privacy",
  "/terms",
  "/return-policy",
  "/data-request",
  "/impressum",
  "/credits",
  "/release-notes",
] as const;

/* The pages about one part of Saver, as listed in src/lib/topics.ts. */
const TOPIC_PAGES = [
  "/to-do-list",
  "/bookmark-manager",
  "/habit-tracker",
  "/discord-bot",
  "/remarkable",
] as const;

/* A search result cuts a description off at about this length. */
const MAX_DESCRIPTION_LENGTH = 160;

test("every page has its own title, a description, and a canonical URL", async ({
  page,
}) => {
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();

  for (const path of PAGES) {
    await page.goto(path);

    const title = await page.title();
    expect(title, `${path} title`).not.toBe("");
    expect(titles.get(title), `${path} shares its title`).toBeUndefined();
    titles.set(title, path);

    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(
      descriptions.get(description ?? ""),
      `${path} shares its description`,
    ).toBeUndefined();
    descriptions.set(description ?? "", path);
    expect(description?.length ?? 0, `${path} description`).toBeGreaterThan(40);
    expect(description?.length ?? 0, `${path} description`).toBeLessThanOrEqual(
      MAX_DESCRIPTION_LENGTH,
    );

    await expect(
      page.locator('link[rel="canonical"]'),
      `${path} canonical`,
    ).toHaveAttribute("href", path === "/" ? SITE_URL : `${SITE_URL}${path}`);

    await expect(page.locator("main"), `${path} main`).toHaveCount(1);
    expect(await page.locator("h1").count(), `${path} h1`).toBeGreaterThan(0);
  }
});

test("icons add no words to the text of a page", async ({ page }) => {
  for (const path of ["/", "/download", ...TOPIC_PAGES]) {
    await page.goto(path);

    const icons = page.locator(".material-symbols-rounded");
    expect(await icons.count(), `${path} icons`).toBeGreaterThan(0);

    const texts = await icons.evaluateAll((elements) =>
      elements.map((element) => element.textContent ?? ""),
    );
    expect(texts.join(""), `${path} icon text`).toBe("");
  }
});

test("the home page describes the site, its publisher, and the app", async ({
  page,
}) => {
  await page.goto("/");

  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  expect(blocks).toHaveLength(1);

  const nodes: { "@type": string; name?: string; url?: string }[] =
    JSON.parse(blocks[0])["@graph"];
  expect(nodes.map((node) => node["@type"])).toEqual([
    "Organization",
    "WebSite",
    "SoftwareApplication",
  ]);

  for (const node of nodes) {
    expect(node.name).toBe("Saver");
    expect(node.url).toBe(`${SITE_URL}/`);
  }
});

test.describe("read without scripts, the way a crawler reads a page", () => {
  /*
    Once the page runs, the download button names the visitor's phone, so on a
    phone all three say the same. A crawler reads the HTML as it is served.
  */
  test.use({ javaScriptEnabled: false });

  test("the home page says what Saver is in the words people search by", async ({
    page,
  }) => {
    await page.goto("/");

    /* The navbar and the footer are on every page, so only the page counts. */
    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const words of ["to-do list", "bookmark manager", "habit tracker"]) {
      expect(text).toContain(words);
    }
  });

  test("no two links on the home page share a text", async ({ page }) => {
    await page.goto("/");

    const texts = await page.locator("a").evaluateAll((links) =>
      links.map((link) => {
        const text = link.textContent?.trim()
          ? link.textContent
          : (link.querySelector("img")?.getAttribute("alt") ?? "");

        return text.replace(/\s+/g, " ").trim().toLowerCase();
      }),
    );
    expect(texts.length).toBeGreaterThan(0);

    const repeated = texts.filter(
      (text, index) => texts.indexOf(text) !== index,
    );
    expect(repeated).toEqual([]);
  });
});

test("the home page and the other topic pages lead to each topic page", async ({
  page,
}) => {
  for (const path of ["/", ...TOPIC_PAGES]) {
    await page.goto(path);

    for (const topic of TOPIC_PAGES) {
      /* The footer links to all of them, so only the page itself counts. */
      const links = page.locator(
        `:is(section, article) a[href="${topic}"]`,
      );
      expect(await links.count(), `${topic} linked from ${path}`).toBe(
        topic === path ? 0 : 1,
      );
    }
  }
});

test("page 1 of the release notes points to the release notes page", async ({
  page,
}) => {
  await page.goto("/release-notes/1");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    `${SITE_URL}/release-notes`,
  );
});

test("the sitemap lists every page once", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);

  const sitemap = await response.text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );

  /* A date for every page, and none that has not come yet. */
  const dates = [
    ...sitemap.matchAll(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g),
  ].map((match) => match[1]);
  const today = new Date().toISOString().slice(0, 10);
  expect(dates).toHaveLength(urls.length);
  expect(dates.filter((date) => date > today)).toEqual([]);

  expect(new Set(urls).size).toBe(urls.length);
  expect(urls).not.toContain(`${SITE_URL}/release-notes/1`);

  for (const path of PAGES) {
    expect(urls).toContain(path === "/" ? SITE_URL : `${SITE_URL}${path}`);
  }
});

test("llms.txt is served, every page points to it, and it quotes the plans of the home page", async ({
  page,
  request,
}) => {
  const response = await request.get("/llms.txt");
  expect(response.ok()).toBe(true);

  const text = await response.text();
  expect(text.startsWith("# Saver\n")).toBe(true);

  for (const path of PAGES) {
    await page.goto(path);
    await expect(
      page.locator('link[rel="describedby"]'),
      `${path} link to llms.txt`,
    ).toHaveAttribute("href", "/llms.txt");
  }

  /*
    llms.txt repeats the plans in its own words, so a price or a limit that
    changes on the home page has to change there too. The home page shows one
    plan at a time, so this reads the text of all three, shown or not.
  */
  await page.goto("/");
  const pricing = (await page.locator("#pricing").textContent()) ?? "";
  const plans = text
    .split("\n")
    .filter((line) => /^- (Free|Plus|Pro), €/.test(line));
  expect(plans).toHaveLength(3);

  for (const plan of plans) {
    for (const figure of plan.match(/€?\d[\d.,]*\d|€?\d/g) ?? []) {
      expect(pricing, `"${figure}" in llms.txt`).toContain(figure);
    }
  }
});

test("the topic pages quote the plans of the home page", async ({ page }) => {
  await page.goto("/");
  const pricing = (await page.locator("#pricing").textContent()) ?? "";

  for (const path of TOPIC_PAGES) {
    await page.goto(path);

    /* The answer that links to the prices is the one that names the limits. */
    const answers = await page
      .locator('article p:has(a[href="/#pricing"])')
      .allInnerTexts();

    for (const figure of answers.join(" ").match(/\d[\d.,]*\d|\d/g) ?? []) {
      expect(pricing, `"${figure}" on ${path}`).toContain(figure);
    }
  }
});
