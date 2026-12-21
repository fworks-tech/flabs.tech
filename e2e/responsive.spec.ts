import { expect, test } from "./fixtures";

const staticRoutes = ["/", "/about", "/blog", "/work", "/projects"];

test.describe("mobile viewport (375px)", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const route of staticRoutes) {
    test(`${route} hamburger menu button is visible and within bounds`, async ({ page }) => {
      await page.goto(route);

      // The floating nav pill was replaced by a hamburger: the header itself
      // is hidden on mobile, the hamburger is the single nav entry point.
      await expect(page.locator("header")).toBeHidden();
      const hamburger = page.locator('[aria-label="Open navigation menu"]');
      await expect(hamburger).toBeVisible();

      const box = await hamburger.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x + box!.width).toBeLessThanOrEqual(375);
    });
  }

  for (const route of staticRoutes) {
    test(`${route} hamburger menu shows all nav links`, async ({ page }) => {
      await page.goto(route);
      await page.locator('[aria-label="Open navigation menu"]').click();

      const links = page.locator('nav[aria-label="Mobile navigation"] a');
      await expect(links.first()).toBeVisible();
      const count = await links.count();
      expect(count).toBeGreaterThanOrEqual(5);
    });
  }
});

test.describe("narrow, tablet and landscape viewports", () => {
  const cases = [
    { label: "320px phone", width: 320, height: 640, mobileNav: true },
    { label: "tablet portrait 768px", width: 768, height: 1024, mobileNav: false },
    { label: "phone landscape 812x375", width: 812, height: 375, mobileNav: false },
  ];

  for (const { label, width, height, mobileNav } of cases) {
    test(`${label} has no horizontal overflow and shows the right nav`, async ({ page }) => {
      await page.setViewportSize({ width, height });

      for (const route of staticRoutes) {
        await page.goto(route);
        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(scrollWidth, `${route} overflows at ${width}px`).toBeLessThanOrEqual(width);

        if (mobileNav) {
          await expect(page.locator('[aria-label="Open navigation menu"]')).toBeVisible();
        } else {
          await expect(page.locator("header")).toBeVisible();
        }
      }
    });
  }

  test("320px uses tight main gutters", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/");
    const paddingLeft = await page.evaluate(() => {
      const main = document.querySelector("main#main-content");
      return main ? window.getComputedStyle(main).paddingLeft : null;
    });
    // --mantine-spacing-sm (12px), not the desktop --mantine-spacing-lg (20px)
    expect(paddingLeft).toBe("12px");
  });
});

test.describe("dark mode toggle", () => {
  for (const route of staticRoutes) {
    test(`${route} switches theme on toggle click`, async ({ page }) => {
      await page.goto(route);
      const html = page.locator("html");
      const initial = await html.getAttribute("data-mantine-color-scheme");
      expect(["dark", "light"]).toContain(initial);

      const toggle = page.locator('[aria-label*="Switch to"]').filter({ visible: true });
      await expect(toggle).toBeVisible();
      await toggle.click();

      const updated = await html.getAttribute("data-mantine-color-scheme");
      expect(updated).not.toBe(initial);
    });
  }
});
