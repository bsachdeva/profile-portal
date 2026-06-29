import { test, expect } from "@playwright/test";

test("browse profile page and search", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Profiles/i }).click();
  await expect(page.getByRole("heading", { name: /User Profiles/i })).toBeVisible();
  await page.getByRole("textbox", { name: /Search profiles/i }).fill("Bruce");
  await expect(page.getByText(/Bruce Wayne/i)).toBeVisible();
});
