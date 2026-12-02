"use client";

import { createdShares, groups, publicCollections, publicFiles, resources, shares } from "./mock-data";
import type { Resource } from "./types";

let mockResources = resources.map((item) => ({ ...item }));
const mockShares = shares.map((item) => ({ ...item }));
let mockCreatedShares = createdShares.map((item) => ({ ...item }));

export const mockService = {
  getResources: () => mockResources.map((item) => ({ ...item })),
  getResource: (id: string) => mockResources.find((item) => item.id === id),
  getShares: () => mockShares.map((item) => ({ ...item })),
  getCreatedShares: () => mockCreatedShares.map((item) => ({ ...item })),
  getGroups: () => groups,
  getPublicFiles: () => publicFiles,
  getPublicCollections: () => publicCollections,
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
