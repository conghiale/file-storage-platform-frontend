import { describe, expect, it } from "vitest";
import { mockService } from "./mock-service";

describe("public mock catalog", () => {
  it("provides enough public files and derives collection contents from public slugs", () => {
    const files = mockService.getPublicFiles();
    const collections = mockService.getPublicCollections();

    expect(files.length).toBeGreaterThanOrEqual(12);
    expect(collections.length).toBeGreaterThanOrEqual(4);
    for (const collection of collections) {
      expect(collection.count).toBe(collection.files.length);
      expect(collection.files.map((file) => file.slug)).toEqual(collection.fileSlugs);
      expect(collection.files.every((file) => files.some((publicFile) => publicFile.slug === file.slug))).toBe(true);
    }
  });

  it("searches public metadata, filters by type, and sorts the results", () => {
    const documents = mockService.searchPublicFiles({ query: "research", type: "Document" });
    const byName = mockService.searchPublicFiles({ type: "PDF", sort: "name" });
    const bySize = mockService.searchPublicFiles({ type: "PDF", sort: "size" });

    expect(documents.map((file) => file.slug)).toEqual(["research-summary"]);
    expect(byName[0].name.localeCompare(byName[1].name)).toBeLessThan(0);
    expect(bySize[0].sizeBytes).toBeLessThan(bySize[1].sizeBytes);
    expect(mockService.getRecentlyPublished(2)[0].publishedAt).toBe("2026-11-29");
  });
});

describe("authenticated workspace mock data", () => {
  it("meets the workspace and administration review data thresholds", () => {
    expect(mockService.getResources()).toHaveLength(20);
    expect(mockService.getShares().length).toBeGreaterThanOrEqual(6);
    expect(mockService.getCreatedShares().length).toBeGreaterThanOrEqual(6);
    expect(mockService.getGroups().length).toBeGreaterThanOrEqual(4);
    expect(mockService.getActivityEvents().length).toBeGreaterThanOrEqual(10);
    expect(mockService.getNotifications().length).toBeGreaterThanOrEqual(6);
    expect(mockService.getAdminUsers().length).toBeGreaterThanOrEqual(8);
    expect(mockService.getAuditEvents().length).toBeGreaterThanOrEqual(10);
    expect(mockService.getSessions().length).toBeGreaterThanOrEqual(3);
    expect(mockService.getLoginHistory().length).toBeGreaterThanOrEqual(3);
    expect(mockService.getPlatformSettings().retentionDays).toBeGreaterThan(0);
  });

  it("derives dashboard totals and file-type breakdown from the active resources", () => {
    const activeResources = mockService.getResources().filter((resource) => !resource.trashed);
    const stats = mockService.getDashboardStats();
    const breakdown = mockService.getFileTypeBreakdown();

    expect(stats.files).toBe(activeResources.filter((resource) => resource.type !== "folder").length);
    expect(stats.groups).toBe(mockService.getGroups().length);
    expect(stats.trash).toBe(mockService.getResources().filter((resource) => resource.trashed).length);
    expect(breakdown.reduce((total, item) => total + item.count, 0)).toBe(stats.files);
    expect(mockService.getDashboardStorageSeries()).toHaveLength(6);
  });

  it("keeps group-owned resources out of My Drive and counts them in their group", () => {
    const personalResources = mockService.getPersonalResources();
    const designResources = mockService.getGroupResources("design");

    expect(personalResources.every((resource) => !resource.groupId)).toBe(true);
    expect(designResources.length).toBeGreaterThan(0);
    expect(mockService.getGroup("design")?.resourceCount).toBe(designResources.length);
  });

  it("preserves a resource cover theme when creating a share", () => {
    mockService.createShare({
      name: "Review Workflow.pdf",
      recipient: "reviewer@example.test",
      role: "Viewer",
      expires: "No expiry",
      type: "pdf",
      coverTheme: "checklist",
    });

    expect(mockService.getCreatedShares()[0].coverTheme).toBe("checklist");
  });
});
