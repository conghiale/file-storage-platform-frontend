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
