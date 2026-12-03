"use client";

import {
  activityEvents,
  adminStorageSeries,
  adminUsers,
  auditEvents,
  createdShares,
  dashboardStorageSeries,
  defaultPreferences,
  groupMembers,
  groups,
  loginHistory,
  notifications,
  platformSettings,
  publicCollections,
  publicFiles,
  resources,
  sessions,
  shares,
} from "./mock-data";
import type {
  ActivityEvent,
  AdminUser,
  AuditEvent,
  DashboardStats,
  FileTypeBreakdown,
  Group,
  GroupMember,
  LoginRecord,
  MockRole,
  MockUser,
  NotificationItem,
  PlatformSettings,
  PublicCollectionView,
  PublicFile,
  PublicFileSort,
  PublicFileType,
  Resource,
  ResourceType,
  SessionItem,
  Share,
  StoragePoint,
  UserPreferences,
} from "./types";

const currentUser: MockUser = {
  id: "user-1",
  name: "Alex Morgan",
  email: "alex.morgan@example.test",
  role: "user",
  initials: "AM",
};

let mockResources = resources.map((item) => ({ ...item }));
const mockShares = shares.map((item) => ({ ...item }));
let mockCreatedShares = createdShares.map((item) => ({ ...item }));
let mockGroups = groups.map((item) => ({ ...item }));
let mockGroupMembers = groupMembers.map((item) => ({ ...item }));
let mockNotifications = notifications.map((item) => ({ ...item }));
let mockActivityEvents = activityEvents.map((item) => ({ ...item }));
let mockSessions = sessions.map((item) => ({ ...item }));
let mockPreferences = { ...defaultPreferences };
let mockPlatformSettings = { ...platformSettings };
const mockAdminUsers = adminUsers.map((item) => ({ ...item }));
let mockRole: MockRole = currentUser.role;
let profile = { name: currentUser.name, email: currentUser.email };

function getCollectionView(slug: string): PublicCollectionView | undefined {
  const collection = publicCollections.find((item) => item.slug === slug);
  if (!collection) return undefined;

  const files = collection.fileSlugs.flatMap((fileSlug) => {
    const file = publicFiles.find((item) => item.slug === fileSlug);
    return file ? [file] : [];
  });

  return { ...collection, count: files.length, files };
}

function getResourceTimestamp(resource: Resource): number {
  if (resource.modifiedAt) return Date.parse(resource.modifiedAt);
  const index = mockResources.findIndex((item) => item.id === resource.id);
  return (mockResources.length - index) * 1000;
}

function getActiveResources(): Resource[] {
  return mockResources.filter((item) => !item.trashed);
}

function getFileType(type: ResourceType): string {
  if (type === "pdf") return "PDF";
  if (type === "image") return "Image";
  if (type === "spreadsheet") return "Spreadsheet";
  if (type === "archive") return "Archive";
  if (type === "document") return "Document";
  return "Folder";
}

export const mockService = {
  getCurrentUser: (): MockUser => ({ ...currentUser, ...profile, role: mockRole, initials: profile.name.split(/\s+/).map((part) => part[0] ?? "").join("").slice(0, 2).toUpperCase() }),
  setCurrentUserRole: (role: MockRole) => {
    mockRole = role;
  },
  getResources: () => mockResources.map((item) => ({ ...item })),
  getPersonalResources: () => mockResources.filter((item) => !item.groupId).map((item) => ({ ...item })),
  getRecentResources: (limit = 6) =>
    [...getActiveResources()]
      .sort((left, right) => getResourceTimestamp(right) - getResourceTimestamp(left))
      .slice(0, limit)
      .map((item) => ({ ...item })),
  getResource: (id: string) => {
    const resource = mockResources.find((item) => item.id === id);
    return resource ? { ...resource } : undefined;
  },
  getShares: () => mockShares.map((item) => ({ ...item })),
  getCreatedShares: () => mockCreatedShares.map((item) => ({ ...item })),
  getGroups: (): Group[] =>
    mockGroups.map((group) => ({
      ...group,
      resourceCount: mockResources.filter((resource) => resource.groupId === group.id && !resource.trashed).length,
    })),
  getGroup: (id: string) => mockService.getGroups().find((group) => group.id === id),
  getGroupResources: (groupId: string) =>
    mockResources.filter((resource) => resource.groupId === groupId && !resource.trashed).map((item) => ({ ...item })),
  getGroupMembers: (groupId: string): GroupMember[] =>
    mockGroupMembers.filter((member) => member.groupId === groupId).map((item) => ({ ...item })),
  createGroup: (name: string, description: string) => {
    const id = `group-${Date.now()}`;
    mockGroups = [{
      id,
      name,
      description,
      role: "Owner",
      members: 1,
      resourceCount: 0,
      lastActivity: "Just now",
      accent: "#2563EB",
    }, ...mockGroups];
    mockGroupMembers = [{
      id: `${id}-owner`,
      groupId: id,
      name: profile.name,
      role: "Owner",
      status: "Active",
      lastActive: "Now",
    }, ...mockGroupMembers];
    return id;
  },
  updateGroup: (id: string, name: string, description: string) => {
    mockGroups = mockGroups.map((group) => group.id === id ? { ...group, name, description } : group);
  },
  getActivityEvents: (groupId?: string): ActivityEvent[] =>
    mockActivityEvents
      .filter((event) => !groupId || event.groupId === groupId)
      .map((item) => ({ ...item })),
  getNotifications: (): NotificationItem[] => mockNotifications.map((item) => ({ ...item })),
  getUnreadNotificationCount: () => mockNotifications.filter((item) => !item.read).length,
  markNotificationRead: (id: string) => {
    mockNotifications = mockNotifications.map((item) => item.id === id ? { ...item, read: true } : item);
  },
  markAllNotificationsRead: () => {
    mockNotifications = mockNotifications.map((item) => ({ ...item, read: true }));
  },
  getDashboardStats: (): DashboardStats => {
    const active = getActiveResources();
    return {
      files: active.filter((item) => item.type !== "folder").length,
      shared: mockShares.length,
      starred: active.filter((item) => item.starred).length,
      groups: mockGroups.length,
      trash: mockResources.filter((item) => item.trashed).length,
      storageUsedGb: 84.2,
      storageQuotaGb: 200,
      storagePercent: 42,
    };
  },
  getDashboardStorageSeries: (): StoragePoint[] => dashboardStorageSeries.map((point) => ({ ...point })),
  getFileTypeBreakdown: (): FileTypeBreakdown[] => {
    const fileTypes: ResourceType[] = ["pdf", "image", "document", "spreadsheet", "archive"];
    const activeFiles = getActiveResources().filter((item) => item.type !== "folder");
    const total = activeFiles.length;
    return fileTypes.map((type) => {
      const count = activeFiles.filter((item) => item.type === type).length;
      return {
        type,
        label: getFileType(type),
        count,
        percent: total ? Math.round((count / total) * 100) : 0,
      };
    });
  },
  getAdminUsers: (): AdminUser[] => mockAdminUsers.map((item) => ({ ...item })),
  getAuditEvents: (): AuditEvent[] => auditEvents.map((item) => ({ ...item })),
  getAdminStorageSeries: (): StoragePoint[] => adminStorageSeries.map((point) => ({ ...point })),
  getAdminMetrics: () => ({
    activeUsers: mockAdminUsers.filter((item) => item.status === "Active").length,
    totalUsers: mockAdminUsers.length,
    unverifiedUsers: mockAdminUsers.filter((item) => item.status === "Unverified").length,
    suspendedUsers: mockAdminUsers.filter((item) => item.status === "Suspended").length,
    storageUsedGb: Number(mockAdminUsers.reduce((total, item) => total + item.storageGb, 0).toFixed(1)),
    publicResources: mockResources.filter((item) => item.sharing === "Public" && !item.trashed).length,
    groups: mockGroups.length,
    auditEvents: auditEvents.length,
  }),
  getSessions: (): SessionItem[] => mockSessions.map((item) => ({ ...item })),
  revokeSession: (id: string) => {
    mockSessions = mockSessions.filter((item) => item.id !== id || item.current);
  },
  getLoginHistory: (): LoginRecord[] => loginHistory.map((item) => ({ ...item })),
  getPreferences: (): UserPreferences => ({ ...mockPreferences }),
  updatePreferences: (updates: Partial<UserPreferences>) => {
    mockPreferences = { ...mockPreferences, ...updates };
  },
  updateProfile: (name: string, email: string) => {
    profile = { name, email };
  },
  getPlatformSettings: (): PlatformSettings => ({ ...mockPlatformSettings }),
  updatePlatformSettings: (updates: Partial<PlatformSettings>) => {
    mockPlatformSettings = { ...mockPlatformSettings, ...updates };
  },
  createShare: ({ name, recipient, role, expires, type, coverTheme }: Omit<Share, "id" | "owner">) => {
    const share: Share = {
      id: `created-${Date.now()}`,
      name,
      owner: profile.name,
      recipient,
      role,
      expires,
      expiresAt: expires === "No expiry" ? undefined : expires,
      type,
      coverTheme,
    };
    mockCreatedShares = [share, ...mockCreatedShares];
    mockActivityEvents = [{
      id: `activity-${Date.now()}`,
      actor: profile.name,
      action: "Shared",
      resource: share.name,
      time: "Just now",
      details: `Access granted to ${recipient ?? "a collaborator"}`,
      type: "share",
    }, ...mockActivityEvents];
    mockNotifications = [{
      id: `notification-${Date.now()}`,
      title: `Share created for ${recipient ?? "a collaborator"}`,
      message: `${share.name} is shared with ${share.role} access.`,
      time: "Just now",
      href: "/app/shared-by-me",
      read: false,
    }, ...mockNotifications];
    return { ...share };
  },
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
  setStarred: (ids: string[], starred: boolean) => {
    mockResources = mockResources.map((item) =>
      ids.includes(item.id) ? { ...item, starred } : item,
    );
  },
  toggleProtection: (id: string) => {
    mockResources = mockResources.map((item) =>
      item.id === id ? { ...item, protected: !item.protected } : item,
    );
  },
  toggleDownloadRestriction: (id: string) => {
    mockResources = mockResources.map((item) =>
      item.id === id ? { ...item, downloadRestricted: !item.downloadRestricted } : item,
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
      owner: profile.name,
      modified: "Just now",
      sharing: "Private",
      starred: false,
    };
    mockResources = [folder, ...mockResources];
  },
  addUploadedResource: (name: string) => {
    const extension = name.toLowerCase().split(".").pop();
    const type: ResourceType = extension === "pdf"
      ? "pdf"
      : extension && ["png", "jpg", "jpeg", "webp"].includes(extension)
        ? "image"
        : extension && ["xls", "xlsx", "csv"].includes(extension)
          ? "spreadsheet"
          : extension && ["zip", "rar", "7z"].includes(extension)
            ? "archive"
            : "document";
    const uploaded: Resource = {
      id: `upload-${Date.now()}`,
      name,
      type,
      size: "Preparing...",
      owner: profile.name,
      modified: "Just now",
      modifiedAt: new Date().toISOString(),
      sharing: "Private",
      starred: false,
    };
    mockResources = [uploaded, ...mockResources];
  },
  addFolder: (name: string) => {
    const folder: Resource = {
      id: `folder-${Date.now()}`,
      name,
      type: "folder",
      size: "—",
      owner: profile.name,
      modified: "Just now",
      modifiedAt: new Date().toISOString(),
      sharing: "Private",
      starred: false,
    };
    mockResources = [folder, ...mockResources];
  },
  revokeCreatedShare: (id: string) => {
    mockCreatedShares = mockCreatedShares.filter((item) => item.id !== id);
  },
};
