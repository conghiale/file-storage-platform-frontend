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

test("Public Files applies URL filters and paginates results", async ({ page }) => {
  await page.goto("/explore/files?q=brand&type=PDF&sort=name");
  await expect(page.getByRole("heading", { name: "Public Files" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Brand Guidelines\.pdf/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Quarterly Performance Report\.pdf/ })).toHaveCount(0);

  await page.goto("/explore/files");
  await expect(page.getByText("12 public files")).toBeVisible();
  await page.getByRole("button", { name: "Next page" }).click();
  await expect(page.getByText("Page 2 of 2")).toBeVisible();
  await expect(page.getByRole("link", { name: /File Discovery Research\.docx/ })).toBeVisible();

  await page.goto("/explore/files?q=no-matching-resource");
  await expect(page.getByRole("heading", { name: "No public files found" })).toBeVisible();
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  await expect(page.getByText("12 public files")).toBeVisible();
});

test("public file detail shows related resources and honest mock download feedback", async ({ page }) => {
  await page.goto("/explore/files/quarterly-report");
  await expect(page.getByRole("heading", { name: "Related public resources" })).toBeVisible();
  await expect(page.locator(".related-section .public-card")).toHaveCount(3);
  await page.getByRole("button", { name: "Download" }).click();
  await expect(page.getByRole("status")).toContainText("not available in this frontend prototype");
});

test("category links filter and collection detail is limited to listed public files", async ({ page }) => {
  await page.goto("/explore");
  await page.getByRole("link", { name: /Images 2 resources/ }).click();
  await expect(page).toHaveURL(/\/explore\/files\?type=Image/);
  await expect(page.getByText("2 public files")).toBeVisible();

  await page.goto("/explore/collections/brand-resources");
  await expect(page.getByText("3 items")).toBeVisible();
  await expect(page.getByRole("link", { name: /Brand Guidelines\.pdf/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /City Guide\.docx/ })).toHaveCount(0);
});
