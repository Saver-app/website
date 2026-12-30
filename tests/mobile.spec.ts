import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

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

const PHONE_WIDTHS = [320, 375, 430] as const;
const MIN_TARGET = 44;

async function openMenu(page: Page) {
  const button = page.getByRole("button", { name: "Menu" });

  /* The button only works once the page has hydrated, so retry the tap. */
  await expect(async () => {
    if ((await button.getAttribute("aria-expanded")) !== "true") {
      await button.tap();
    }
    await expect(button).toHaveAttribute("aria-expanded", "true", {
      timeout: 500,
    });
  }).toPass();

  return button;
}

for (const width of PHONE_WIDTHS) {
  test(`pages do not scroll sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });

    for (const path of PAGES) {
      await page.goto(path);

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );

      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("the menu opens, lists every link, and closes again", async ({ page }) => {
  await page.goto("/");

  const button = await openMenu(page);
  const menu = page.locator("#navbar-mobile-menu");

  await expect(menu).toBeVisible();
  for (const label of ["Tasks", "Bookmarks", "Habits", "Spaces"]) {
    await expect(
      menu.getByRole("link", { name: new RegExp(`^${label} `) }),
    ).toBeVisible();
  }
  for (const label of ["iPhone and iPad", "reMarkable", "Pricing", "Docs"]) {
    await expect(
      menu.getByRole("link", { name: label, exact: true }),
    ).toBeVisible();
  }

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(button).toHaveAttribute("aria-expanded", "false");

  await openMenu(page);
  const box = await menu.boundingBox();
  await page.touchscreen.tap(100, (box?.y ?? 0) + (box?.height ?? 0) + 80);
  await expect(menu).toBeHidden();
});

test("a menu link scrolls to its section and clears the navbar", async ({
  page,
}) => {
  await page.goto("/");
  await openMenu(page);

  await page
    .locator("#navbar-mobile-menu")
    .getByRole("link", { name: "Pricing", exact: true })
    .tap();

  await expect(page.locator("#navbar-mobile-menu")).toBeHidden();
  await expect(page).toHaveURL(/#pricing$/);

  const heading = page.locator("#pricing h2");
  await expect(heading).toBeInViewport();

  const headingTop = (await heading.boundingBox())?.y ?? 0;
  expect(headingTop).toBeGreaterThan(64);
});

for (const [width, height] of [
  [568, 320],
  [740, 360],
] as const) {
  test(`the whole menu is reachable sideways at ${width}x${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await openMenu(page);

    const menu = page.locator("#navbar-mobile-menu");
    const box = await menu.boundingBox();
    expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(height);

    const lastAction = menu.getByRole("link", { name: "Open web app" });
    await lastAction.scrollIntoViewIfNeeded();
    await expect(lastAction).toBeInViewport();
  });
}

test("touch targets are at least 44px tall", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto("/");

  const heights = await page.evaluate(() => {
    const measure = (selector: string) =>
      [...document.querySelectorAll(selector)]
        /* The desktop's "Features" button is in the page but not shown. */
        .filter((element) => element.getClientRects().length > 0)
        .map((element) => ({
          label: (element.textContent ?? "").trim().slice(0, 40),
          height: Math.round(element.getBoundingClientRect().height),
        }));

    return [
      ...measure("nav button"),
      ...measure("footer a"),
      ...measure("#spaces :is(a, button)"),
      ...measure("#platforms a"),
      ...measure("#community a"),
      ...measure('a[href="#platforms"]'),
    ];
  });

  expect(heights.length).toBeGreaterThan(20);
  for (const target of heights) {
    expect(target.height, target.label).toBeGreaterThanOrEqual(MIN_TARGET - 1);
  }
});

test("the board on the home page switches plans and can be ticked", async ({
  page,
}) => {
  await page.goto("/");

  const board = page.locator("#spaces");
  const flights = board.getByRole("checkbox", { name: "Book the flights" });
  await expect(flights).toHaveAttribute("aria-checked", "true");

  /* Ticking only works once the page has hydrated, so retry the tap. */
  const railPass = board.getByRole("checkbox", { name: "Buy the Japan Rail Pass" });
  await expect(async () => {
    await railPass.tap();
    await expect(railPass).toHaveAttribute("aria-checked", "true", {
      timeout: 500,
    });
  }).toPass();

  await expect(board.getByText("3 of 5 per week")).toBeVisible();
  await board.getByRole("checkbox", { name: "Learn 10 words, Monday" }).tap();
  await expect(board.getByText("2 of 5 per week")).toBeVisible();

  await board.getByRole("tab", { name: "A semester" }).tap();
  await expect(flights).toBeHidden();
  await expect(
    board.getByRole("checkbox", { name: "Hand in the lab report" }),
  ).toBeVisible();
  await expect(board.getByRole("tabpanel")).toHaveAccessibleName("A semester");
});

test("picking a plan shows what it gives you, without scripts", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");

  const pricing = page.locator("#pricing");
  await expect(pricing.getByRole("radio", { name: /^Plus / })).toBeChecked();
  await expect(pricing.getByText("750", { exact: true })).toBeVisible();
  await expect(pricing.getByRole("link", { name: "Start Plus" })).toBeVisible();
  await expect(pricing.getByText("3,000", { exact: true })).toBeHidden();

  await pricing.getByRole("radio", { name: /^Pro / }).check();
  await expect(pricing.getByText("3,000", { exact: true })).toBeVisible();
  await expect(pricing.getByText("Custom Discord bot")).toBeVisible();
  await expect(pricing.getByRole("link", { name: "Start Pro" })).toBeVisible();
  await expect(pricing.getByText("750", { exact: true })).toBeHidden();

  await context.close();
});

test("on a wide screen the features panel opens, and Escape closes it", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const button = page.getByRole("button", { name: "Features" });
  const panel = page.locator("#navbar-features");
  await expect(async () => {
    if (!(await panel.isVisible())) {
      await button.click();
    }
    await expect(panel).toBeVisible({ timeout: 500 });
  }).toPass();

  await expect(panel.getByRole("link", { name: /^Habits / })).toHaveAttribute(
    "href",
    "/habit-tracker",
  );

  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(button).toBeFocused();
});

test("the hero phone is a real image that loads without scripts", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");

  const phone = page.getByAltText("A shopping list in Saver", { exact: true });
  await expect(phone).toBeVisible();
  await expect
    .poll(() => phone.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);

  await expect(page.getByAltText("Saver", { exact: true })).toBeVisible();
  await context.close();
});

test("the support form fits a small phone and keeps 16px inputs", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/support");

  for (const label of ["Name", "Email", "Message"]) {
    const field = page.getByLabel(label);
    await expect(field).toBeVisible();

    /* Below 16px, iOS Safari zooms the page when the field is focused. */
    const fontSize = await field.evaluate((element) =>
      parseFloat(getComputedStyle(element).fontSize),
    );
    expect(fontSize, label).toBeGreaterThanOrEqual(16);
  }

  await expect(
    page.getByRole("button", { name: "Send message" }),
  ).toBeVisible();
});
