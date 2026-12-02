"use client";

import { createdShares, groups, publicCollections, publicFiles, resources, shares } from "./mock-data";
import type {
  PublicCollectionView,
  PublicFile,
  PublicFileSort,
  PublicFileType,
  Resource,
} from "./types";

let mockResources = resources.map((item) => ({ ...item }));
const mockShares = shares.map((item) => ({ ...item }));
let mockCreatedShares = createdShares.map((item) => ({ ...item }));

function getCollectionView(slug: string): PublicCollectionView | undefined {
  const collection = publicCollections.find((item) => item.slug === slug);
  if (!collection) return undefined;

  const files = collection.fileSlugs.flatMap((fileSlug) => {
    const file = publicFiles.find((item) => item.slug === fileSlug);
    return file ? [file] : [];
  });

  return { ...collection, count: files.length, files };
}

export const mockService = {
  getResources: () => mockResources.map((item) => ({ ...item })),
  getResource: (id: string) => mockResources.find((item) => item.id === id),
  getShares: () => mockShares.map((item) => ({ ...item })),
  getCreatedShares: () => mockCreatedShares.map((item) => ({ ...item })),
  getGroups: () => groups,
  getPublicFiles: () => publicFiles.map((item) => ({ ...item })),
  getPublicFile: (slug: string) => publicFiles.find((item) => item.slug === slug),
  getFeaturedPublicFiles: () => publicFiles.filter((item) => item.featured),
  getRecentlyPublished: (limit = 8) =>
    [...publicFiles]
      .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt))
      .slice(0, limit),
  getPublicCategoryCounts: (): Record<PublicFileType, number> => ({
    PDF: publicFiles.filter((item) => item.type === "PDF").length,
    Image: publicFiles.filter((item) => item.type === "Image").length,
    Document: publicFiles.filter((item) => item.type === "Document").length,
    Spreadsheet: publicFiles.filter((item) => item.type === "Spreadsheet").length,
    Archive: publicFiles.filter((item) => item.type === "Archive").length,
  }),
  searchPublicFiles: ({
    query = "",
    type = "All",
    sort = "recent",
  }: {
    query?: string;
    type?: PublicFileType | "All";
    sort?: PublicFileSort;
  } = {}): PublicFile[] => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    const results = publicFiles.filter((file) => {
      const matchesType = type === "All" || file.type === type;
      const searchableText = `${file.name} ${file.description} ${file.publisher}`.toLocaleLowerCase();
      return matchesType && searchableText.includes(normalizedQuery);
    });

    return results.sort((left, right) => {
      if (sort === "name") return left.name.localeCompare(right.name);
      if (sort === "size") return left.sizeBytes - right.sizeBytes;
      return right.publishedAt.localeCompare(left.publishedAt);
    });
  },
  getPublicCollections: () =>
    publicCollections.flatMap((collection) => {
      const view = getCollectionView(collection.slug);
      return view ? [view] : [];
    }),
  getPublicCollection: (slug: string) => getCollectionView(slug),
  toggleStar: (id: string) => {
    mockResources = mockResources.map((item) =>
      item.id === id ? { ...item, starred: !item.starred } : item,
    );
  },
  deleteResources: (ids: string[]) => {
    mockResources = mockResources.map((item) =>
      ids.includes(item.id) ? { ...item, trashed: true } : item,
    );
  },
  restoreResources: (ids: string[]) => {
    mockResources = mockResources.map((item) =>
      ids.includes(item.id) ? { ...item, trashed: false } : item,
    );
  },
  permanentDelete: (ids: string[]) => {
    mockResources = mockResources.filter((item) => !ids.includes(item.id));
  },
  renameResource: (id: string, name: string) => {
    mockResources = mockResources.map((item) =>
      item.id === id ? { ...item, name } : item,
    );
  },
  createFolder: (name: string) => {
    const folder: Resource = {
      id: `folder-${Date.now()}`,
      name,
      type: "folder",
      size: "0 items",
      owner: "Alex Morgan",
      modified: "Just now",
      sharing: "Private",
      starred: false,
    };
    mockResources = [folder, ...mockResources];
  },
  addUploadedResource: (name: string) => {
    const uploaded: Resource = {
      id: `upload-${Date.now()}`,
      name,
      type: name.toLowerCase().endsWith(".pdf") ? "pdf" : name.toLowerCase().match(/\.(png|jpg|jpeg)$/) ? "image" : "document",
      size: "Preparing...",
      owner: "Alex Morgan",
      modified: "Just now",
      sharing: "Private",
      starred: false,
    };
    mockResources = [uploaded, ...mockResources];
  },
  revokeCreatedShare: (id: string) => {
    mockCreatedShares = mockCreatedShares.filter((item) => item.id !== id);
  },
};
