export type ResourceType = "folder" | "pdf" | "image" | "document" | "spreadsheet" | "archive";

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  size: string;
  owner: string;
  modified: string;
  sharing: "Private" | "Shared" | "Public";
  starred: boolean;
  trashed?: boolean;
  protected?: boolean;
  downloadRestricted?: boolean;
  groupId?: string;
  sizeBytes?: number;
  modifiedAt?: string;
  coverTheme?: PublicCoverTheme;
}

export interface Share {
  id: string;
  name: string;
  owner: string;
  recipient?: string;
  role: "Viewer" | "Editor";
  expires: string;
  expiresAt?: string;
  type: ResourceType;
  coverTheme?: PublicCoverTheme;
}

export type GroupRole = "Owner" | "Admin" | "Editor" | "Viewer";

export interface Group {
  id: string;
  name: string;
  description: string;
  role: GroupRole;
  members: number;
  accent: string;
  resourceCount: number;
  lastActivity: string;
}

export interface GroupMember {
  id: string;
  groupId: string;
  name: string;
  role: GroupRole;
  status: "Active" | "Invited";
  lastActive: string;
}

export type MockRole = "user" | "system_admin";

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: MockRole;
  initials: string;
}

export type ActivityType = "upload" | "share" | "create" | "restore" | "security" | "publish" | "group";

export interface ActivityEvent {
  id: string;
  actor: string;
  action: string;
  resource: string;
  time: string;
  details: string;
  type: ActivityType;
  groupId?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  href: string;
  read: boolean;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: MockRole;
  status: "Active" | "Unverified" | "Suspended";
  storageGb: number;
  lastActive: string;
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  scope: string;
  time: string;
  result: "Success" | "Review";
}

export interface SessionItem {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface LoginRecord {
  id: string;
  device: string;
  location: string;
  time: string;
  result: "Success" | "Failed";
}

export interface DashboardStats {
  files: number;
  shared: number;
  starred: number;
  groups: number;
  trash: number;
  storageUsedGb: number;
  storageQuotaGb: number;
  storagePercent: number;
}

export interface StoragePoint {
  label: string;
  value: number;
}

export interface FileTypeBreakdown {
  type: ResourceType;
  label: string;
  count: number;
  percent: number;
}

export interface UserPreferences {
  theme: "Light" | "Dark" | "System";
  sidebarCollapsed: boolean;
  defaultView: "List" | "Grid";
  language: string;
  timezone: string;
  notificationsEnabled: boolean;
}

export interface PlatformSettings {
  registrationEnabled: boolean;
  publicPublishingEnabled: boolean;
  maxUploadSizeGb: number;
  defaultQuotaGb: number;
  retentionDays: number;
  maintenanceMode: boolean;
}

export type PublicFileType = "PDF" | "Image" | "Document" | "Spreadsheet" | "Archive";
export type PublicFileSort = "recent" | "name" | "size";
export type PublicCoverTheme =
  | "blueprint"
  | "campaign"
  | "brand"
  | "community"
  | "product"
  | "gallery"
  | "checklist"
  | "nature"
  | "analytics"
  | "icons"
  | "archive"
  | "research";

export interface PublicFile {
  slug: string;
  name: string;
  type: PublicFileType;
  size: string;
  sizeBytes: number;
  publisher: string;
  publishedAt: string;
  description: string;
  download: boolean;
  featured?: boolean;
  coverTheme: PublicCoverTheme;
}

export interface PublicCollection {
  slug: string;
  name: string;
  description: string;
  coverTheme: PublicCoverTheme;
  fileSlugs: string[];
}

export interface PublicCollectionView extends PublicCollection {
  count: number;
  files: PublicFile[];
}
