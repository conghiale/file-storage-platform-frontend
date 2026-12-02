import { expect, test } from "@playwright/test";

const routes = [
  "/explore",
  "/explore/files",
  "/explore/files/quarterly-report",
  "/explore/collections",
  "/explore/collections/brand-resources",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/app",
  "/app/drive",
  "/app/files/quarterly-report",
  "/app/shared-with-me",
  "/app/shared-by-me",
  "/app/recent",
  "/app/starred",
  "/app/groups",
  "/app/groups/design",
  "/app/groups/design/settings",
  "/app/activity",
  "/app/trash",
  "/app/search",
  "/app/settings/profile",
  "/app/settings/preferences",
  "/app/settings/security",
  "/app/notifications",
  "/admin",
  "/admin/users",
  "/admin/settings",
  "/admin/audit-logs",
];

test("all documented route families render", async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.ok(), `${route} should return a successful response`).toBeTruthy();
  }
});

test("My Drive supports view and folder interactions", async ({ page }) => {
  await page.goto("/app/drive");
  await expect(page.getByRole("heading", { name: "My Drive" })).toBeVisible();
  await page.getByRole("button", { name: "Grid view" }).click();
  await expect(page.locator(".resource-card").first()).toBeVisible();
  await page.getByRole("button", { name: "New folder" }).click();
  await page.getByLabel("Folder name").fill("Review Folder");
  await page.getByRole("button", { name: "Create folder" }).click();
  await expect(page.getByText("Review Folder", { exact: true }).first()).toBeVisible();
});
