import { expect, test } from "@playwright/test";

test("renders the frontend foundation", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Find useful files, guides and resources" }),
  ).toBeVisible();
});
