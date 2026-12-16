import { expect, test } from "@playwright/test";

for (const width of [390, 768, 1440]) {
  test(`editorial home and guide link work at ${width}px`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Understand every square foot.");
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
    await expect(page.getByRole("contentinfo")).toContainText("Educational content");
    await expect.poll(() => page.locator(".hero-image").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1536);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
    await page.getByRole("link", { name: "Explore the property guide" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The property guide", { timeout: 25_000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}
