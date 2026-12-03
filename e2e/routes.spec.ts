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

test("workspace dashboard is data-rich and group tabs switch panels", async ({ page }) => {
  await page.goto("/app");
  await expect(page.getByRole("heading", { name: "Good morning, Alex" })).toBeVisible();
  await expect(page.locator(".stats-grid .stat-card")).toHaveCount(6);
  await expect(page.getByRole("heading", { name: "Usage trend" })).toBeVisible();
  await expect(page.locator(".recent-resource-card")).toHaveCount(5);

  await page.goto("/app/groups/design");
  await page.getByRole("tab", { name: /Members/ }).click();
  await expect(page.getByText("Jamie Chen")).toBeVisible();
  await page.getByRole("tab", { name: "Activity" }).click();
  await expect(page.locator(".activity-feed-item").first()).toBeVisible();
  await page.getByRole("tab", { name: /Files/ }).click();
  await expect(page.locator(".group-file-card").first()).toBeVisible();
});

test("share filters and revocation update the mock list", async ({ page }) => {
  await page.goto("/app/shared-by-me");
  await expect(page.locator(".share-card-row")).toHaveCount(6);
  await page.getByLabel("Filter by permission").selectOption("Viewer");
  await expect(page.locator(".share-card-row")).toHaveCount(3);
  await page.getByLabel("Filter by permission").selectOption("All");
  await page.getByRole("button", { name: "Revoke" }).first().click();
  await expect(page.getByRole("dialog", { name: "Revoke share access?" })).toBeVisible();
  await page.getByRole("button", { name: "Revoke access" }).click();
  await expect(page.locator(".share-card-row")).toHaveCount(5);
  await expect(page.getByRole("status")).toContainText("was revoked");
});

test("file protection and download restriction remain independent", async ({ page }) => {
  await page.goto("/app/files/quarterly-report");
  const download = page.getByRole("button", { name: "Download", exact: true });
  await expect(download).toBeEnabled();
  await page.getByRole("button", { name: "Remove protection" }).click();
  await expect(download).toBeEnabled();
  await page.getByRole("button", { name: "Restrict download" }).click();
  await expect(download).toBeDisabled();
});

test("user menu switches roles and unlocks the administration pages", async ({ page }) => {
  await page.goto("/app");
  await page.getByRole("button", { name: "User menu" }).click();
  await page.getByRole("button", { name: "Switch to System Admin" }).click();
  const navigation = page.getByRole("navigation", { name: "Workspace" });
  await expect(navigation.getByRole("link", { name: "User Management" })).toBeVisible();
  await navigation.getByRole("link", { name: "User Management" }).click();
  await expect(page.getByRole("heading", { name: "User management" })).toBeVisible();
  await expect(page.locator(".admin-table tbody tr")).toHaveCount(8);
  await expect(page.getByText("a•••@example.test").first()).toBeVisible();
  await navigation.getByRole("link", { name: "Admin Dashboard" }).click();
  await expect(page.getByRole("heading", { name: "Platform overview" })).toBeVisible();
  await expect(page.locator(".admin-stats-grid .stat-card")).toHaveCount(6);
  await navigation.getByRole("link", { name: "System Settings" }).click();
  await expect(page.getByRole("heading", { name: "System settings" })).toBeVisible();
  await page.getByRole("checkbox", { name: /Allow public publishing/ }).uncheck();
  await page.getByRole("button", { name: "Save platform settings" }).click();
  await expect(page.getByRole("status")).toContainText("Platform settings saved");
  await navigation.getByRole("link", { name: "Audit Logs" }).click();
  await expect(page.getByRole("heading", { name: "Audit logs" })).toBeVisible();
  await page.getByLabel("Filter audit scope").selectOption("Authentication");
  await expect(page.locator("main .admin-table-wrap .audit-table tbody tr")).toHaveCount(2);
});

test("notifications can be marked read and workspace search uses its URL query", async ({ page }) => {
  await page.goto("/app/notifications");
  await expect(page.getByText("3 unread")).toBeVisible();
  await page.getByRole("button", { name: /Mark all read/ }).click();
  await expect(page.getByRole("button", { name: /Mark all read/ })).toHaveCount(0);

  await page.goto("/app/search?q=quarterly");
  await expect(page.getByRole("heading", { name: "Search results" })).toBeVisible();
  await expect(page.getByText("Quarterly Report.pdf")).toBeVisible();
});

test("workspace stays within common tablet and mobile viewport widths", async ({ page }) => {
  for (const width of [1024, 760, 430]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/app");
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content, `workspace should not overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
  await page.getByRole("button", { name: "User menu" }).click();
  await expect(page.getByRole("button", { name: "Switch to System Admin" })).toBeVisible();
});

test("sidebar toggles, exposes keyboard and hover labels, and keeps all navigation together", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/app");
  await page.getByRole("button", { name: "User menu" }).click();
  await page.getByRole("button", { name: "Switch to System Admin" }).click();
  const nav = page.getByRole("navigation", { name: "Workspace" });
  for (const name of ["Dashboard", "My Drive", "Admin Dashboard", "User Management", "System Settings", "Audit Logs", "Settings", "Security"]) {
    await expect(nav.getByRole("link", { name, exact: true })).toHaveCount(1);
  }
  await expect(nav).toHaveCSS("overflow-y", "auto");
  await page.getByRole("button", { name: "Collapse sidebar" }).click();
  const drive = nav.getByRole("link", { name: "My Drive" });
  await drive.hover();
  await expect(page.locator(".nav-tooltip")).toHaveText("My Drive");
  await page.mouse.move(400, 200);
  await drive.focus();
  await expect(page.locator(".nav-tooltip")).toHaveText("My Drive");
  await drive.click();
  await expect(page.getByRole("heading", { name: "My Drive" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Expand sidebar" })).toBeVisible();
  await nav.getByRole("link", { name: "Admin Dashboard" }).click();
  await expect(page.getByRole("heading", { name: "Platform overview" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Expand sidebar" })).toBeVisible();
  await page.setViewportSize({ width: 430, height: 900 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(nav.locator(".nav-label", { hasText: "My Drive" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Expand sidebar" })).toBeHidden();
  await nav.getByRole("link", { name: "Settings", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Profile settings" })).toBeVisible();
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.getByRole("button", { name: "Expand sidebar" }).click();
  await expect(nav.locator(".nav-label", { hasText: "My Drive" })).toBeVisible();
});

test("theme changes immediately and survives workspace navigation", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/app/settings/preferences");
  const theme = page.getByRole("combobox", { name: /^Theme/ });
  const shell = page.locator(".app-shell:visible");
  const light = await shell.evaluate((element) => getComputedStyle(element).backgroundColor);
  await theme.selectOption("Dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const dark = await shell.evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(dark).not.toBe(light);
  const activeContrast = await page.locator(".settings-navigation a.active").evaluate((element) => {
    const style = getComputedStyle(element);
    const luminance = (color: string) => {
      const channels = color.match(/\d+/g)!.slice(0, 3).map((value) => {
        const channel = Number(value) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
    };
    const [foreground, background] = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => b - a);
    return (foreground + 0.05) / (background + 0.05);
  });
  expect(activeContrast).toBeGreaterThanOrEqual(4.5);
  await theme.selectOption("System");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "system");
  await expect(shell).toHaveCSS("background-color", dark);
  await page.getByRole("navigation", { name: "Workspace" }).getByRole("link", { name: "Dashboard", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Good morning, Alex" })).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "system");
  await page.getByRole("button", { name: "User menu" }).click();
  await page.locator("#profile-menu").getByRole("link", { name: "Preferences", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Workspace appearance" })).toBeVisible();
  await expect(theme).toHaveValue("System");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(shell).toHaveCSS("background-color", light);
  await theme.selectOption("Light");
  await expect(shell).toHaveCSS("background-color", light);
});

test("user and admin storage charts render thin non-scaling lines", async ({ page }) => {
  await page.goto("/app");
  const userLine = page.locator(".dashboard-sparkline polyline");
  await expect(userLine).toHaveAttribute("stroke-width", "1.5");
  await expect(userLine).toHaveAttribute("vector-effect", "non-scaling-stroke");
  await page.getByRole("button", { name: "User menu" }).click();
  await page.getByRole("button", { name: "Switch to System Admin" }).click();
  await page.getByRole("navigation", { name: "Workspace" }).getByRole("link", { name: "Admin Dashboard" }).click();
  const adminLine = page.locator(".admin-sparkline polyline");
  await expect(adminLine).toHaveAttribute("stroke-width", "1.5");
  await expect(adminLine).toHaveAttribute("vector-effect", "non-scaling-stroke");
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
