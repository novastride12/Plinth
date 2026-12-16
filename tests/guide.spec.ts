import { expect, test } from "@playwright/test";

test("follows the learning timeline and searches the full explanations", async ({ page }) => {
  await page.goto("/guide/");
  const timeline = page.getByRole("list", { name: "Property learning timeline" });
  const stages = timeline.getByRole("heading", { level: 2 });
  await expect(stages).toHaveText([
    "Property basics", "Developers & RERA", "Bengaluru records",
    "Buying & registration", "Owning & renting", "Investing & selling", "Worked example",
  ]);
  await expect(page.locator("details")).toHaveCount(25);
  await page.getByRole("link", { name: "Next · Developers & RERA" }).click();
  await expect(page).toHaveURL(/#regulation$/);
  await page.getByRole("searchbox", { name: "Find a topic" }).fill("separate scheduled-bank account");
  await expect(page.getByRole("status")).toHaveText("1 topic found");
  await page.getByText("What is RERA?", { exact: true }).click();
  const entry = page.locator("#rera");
  await expect(entry.getByText(/70% of amounts/)).toBeVisible();
  await expect(entry.getByRole("link", { name: "India Code · RERA Act" })).toHaveAttribute("href", /indiacode\.nic\.in/);
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.locator("details")).toHaveCount(25);
});

test("opens a previous lesson link at the matching timeline entry", async ({ page }) => {
  await page.goto("/learn/khata-and-records/overview/");
  await expect(page).toHaveURL(/\/guide\/#khata-and-records$/);
  const khata = page.locator("#khata-and-records");
  await expect(khata.getByText(/Khata is a municipal property account/)).toBeVisible();
  await expect(khata.getByRole("link", { name: /e-Aasthi · Application documents/ })).toBeVisible();
});

test("highlights the active section and opens a separate sources page", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Primary" });
  await expect(navigation.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  await navigation.getByRole("link", { name: "Property guide" }).click();
  await expect(navigation.getByRole("link", { name: "Property guide" })).toHaveAttribute("aria-current", "page");
  await expect(navigation.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current", "page");
  await navigation.getByRole("link", { name: "Official sources" }).click();
  await expect(page).toHaveURL(/\/sources\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Official sources");
  await expect(navigation.getByRole("link", { name: "Official sources" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("link", { name: "Karnataka RERA", exact: true })).toHaveAttribute("href", /rera\.karnataka\.gov\.in/);
});

test("opens a law from the navigation and filters the full reference", async ({ page }) => {
  await page.goto("/guide/");
  const navigation = page.getByRole("navigation", { name: "Primary" });
  await navigation.getByRole("link", { name: "Property laws", exact: true }).click();
  await expect(navigation.getByRole("link", { name: "Property laws", exact: true })).toHaveAttribute("aria-current", "page");
  await page.getByRole("searchbox", { name: "Search property laws" }).fill("non-alienation terms");
  await expect(page.getByRole("status")).toHaveText("1 result found");
  await page.getByText("Karnataka PTCL Act, 1978", { exact: true }).click();
  await expect(page.locator("#granted-lands").getByText(/original grant order/)).toBeVisible();
});

test("deep-links to a worked savings example and returns to the guide", async ({ page }) => {
  await page.goto("/savings/#resident-withholding");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Where you can save");
  await expect(page.locator("#resident-withholding").getByText(/that gives ₹52,000/)).toBeVisible();
  await expect(page.locator("#resident-withholding").getByRole("link", { name: /Form 141 guidance/ })).toHaveAttribute("href", /incometaxindia\.gov\.in/);
  await page.locator("#resident-withholding").getByRole("link", { name: "Related guide topic" }).click();
  await expect(page).toHaveURL(/\/guide\/#property-tax$/);
});
