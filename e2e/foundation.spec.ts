import { expect, test } from "@playwright/test";

test("renders the frontend foundation", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Your Space. Your Data. Your Control." }),
  ).toBeVisible();
});
