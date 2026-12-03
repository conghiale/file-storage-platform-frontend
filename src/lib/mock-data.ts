import type {
  ActivityEvent,
  AdminUser,
  AuditEvent,
  Group,
  GroupMember,
  LoginRecord,
  NotificationItem,
  PlatformSettings,
  PublicCollection,
  PublicFile,
  Resource,
  SessionItem,
  Share,
  StoragePoint,
  UserPreferences,
} from "./types";

export const resources: Resource[] = [
  { id: "product-roadmap", name: "Product Roadmap", type: "folder", size: "12 items", owner: "Alex Morgan", modified: "Today, 10:32", sharing: "Private", starred: true },
  { id: "brand-assets", name: "Brand Assets", type: "folder", size: "28 items", owner: "Alex Morgan", modified: "Yesterday", sharing: "Shared", starred: false },
  { id: "contracts", name: "Contracts", type: "folder", size: "8 items", owner: "Alex Morgan", modified: "Nov 28", sharing: "Private", starred: false },
  { id: "quarterly-report", name: "Quarterly Report.pdf", type: "pdf", size: "8.4 MB", owner: "Alex Morgan", modified: "Today, 09:18", sharing: "Public", starred: true, protected: true },
  { id: "team-photo", name: "Team Workshop.jpg", type: "image", size: "4.2 MB", owner: "Design Studio", modified: "Yesterday", sharing: "Shared", starred: false, groupId: "design" },
  { id: "project-plan", name: "Project Plan.docx", type: "document", size: "1.8 MB", owner: "Marketing Team", modified: "Nov 29", sharing: "Shared", starred: true, groupId: "marketing" },
  { id: "budget-forecast", name: "Budget Forecast.xlsx", type: "spreadsheet", size: "2.1 MB", owner: "Operations", modified: "Nov 27", sharing: "Shared", starred: false, groupId: "operations" },
  { id: "design-package", name: "Design Package.zip", type: "archive", size: "36.7 MB", owner: "Alex Morgan", modified: "Nov 26", sharing: "Private", starred: false },
  { id: "campaign-results", name: "Campaign Results.pdf", type: "pdf", size: "6.3 MB", owner: "Alex Morgan", modified: "Nov 25", sharing: "Shared", starred: false },
  { id: "customer-list", name: "Customer Interview Notes.docx", type: "document", size: "920 KB", owner: "Product Council", modified: "Nov 24", sharing: "Shared", starred: true, groupId: "product" },
  { id: "launch-photo", name: "Launch Banner.png", type: "image", size: "3.6 MB", owner: "Customer Success", modified: "Nov 22", sharing: "Public", starred: false, groupId: "customer-success" },
  { id: "archive-2025", name: "Archive 2025.zip", type: "archive", size: "82 MB", owner: "Alex Morgan", modified: "Nov 20", sharing: "Private", starred: false, trashed: true },
  { id: "spring-campaign", name: "Spring Campaign Brief.docx", type: "document", size: "2.4 MB", sizeBytes: 2516582, owner: "Marketing Team", modified: "Today, 08:42", modifiedAt: "2026-12-02T08:42:00Z", sharing: "Shared", starred: true, groupId: "marketing", coverTheme: "campaign" },
  { id: "monthly-metrics", name: "Monthly Metrics.xlsx", type: "spreadsheet", size: "1.2 MB", sizeBytes: 1258291, owner: "Alex Morgan", modified: "Yesterday", modifiedAt: "2026-12-01T14:15:00Z", sharing: "Private", starred: false, coverTheme: "analytics" },
  { id: "review-workflow", name: "Review Workflow.pdf", type: "pdf", size: "3.8 MB", sizeBytes: 3984589, owner: "Alex Morgan", modified: "Nov 30", modifiedAt: "2026-11-30T16:20:00Z", sharing: "Shared", starred: false, protected: true, coverTheme: "checklist" },
  { id: "workspace-cover", name: "Workspace Cover.jpg", type: "image", size: "5.1 MB", sizeBytes: 5347737, owner: "Design Studio", modified: "Nov 29", modifiedAt: "2026-11-29T11:05:00Z", sharing: "Shared", starred: true, groupId: "design", coverTheme: "gallery" },
  { id: "research-folder", name: "Research Library", type: "folder", size: "16 items", owner: "Alex Morgan", modified: "Nov 28", modifiedAt: "2026-11-28T15:40:00Z", sharing: "Private", starred: false, coverTheme: "research" },
  { id: "service-proposal", name: "Service Proposal.pdf", type: "pdf", size: "7.6 MB", sizeBytes: 7969177, owner: "Alex Morgan", modified: "Nov 27", modifiedAt: "2026-11-27T09:10:00Z", sharing: "Public", starred: false, coverTheme: "blueprint" },
  { id: "campaign-assets", name: "Campaign Assets.zip", type: "archive", size: "24.8 MB", sizeBytes: 26004684, owner: "Marketing Team", modified: "Nov 26", modifiedAt: "2026-11-26T13:25:00Z", sharing: "Shared", starred: false, groupId: "marketing", coverTheme: "archive" },
  { id: "team-handbook", name: "Team Handbook.docx", type: "document", size: "1.1 MB", sizeBytes: 1153433, owner: "Alex Morgan", modified: "Nov 25", modifiedAt: "2026-11-25T10:00:00Z", sharing: "Private", starred: true, coverTheme: "community" },
];

export const shares: Share[] = [
  { id: "share-1", name: "Project Plan.docx", owner: "Jamie Chen", role: "Editor", expires: "Dec 18, 2026", type: "document" },
  { id: "share-2", name: "Brand Guidelines.pdf", owner: "Morgan Lee", role: "Viewer", expires: "No expiry", type: "pdf", coverTheme: "brand" },
  { id: "share-3", name: "Client Workshop", owner: "Riley Park", role: "Editor", expires: "Jan 4, 2027", type: "folder" },
  { id: "share-4", name: "Quarterly Budget.xlsx", owner: "Jamie Chen", role: "Viewer", expires: "Tomorrow", expiresAt: "2026-12-03", type: "spreadsheet" },
  { id: "share-5", name: "Field Research.zip", owner: "Morgan Lee", role: "Viewer", expires: "Feb 12, 2027", expiresAt: "2027-02-12", type: "archive", coverTheme: "research" },
  { id: "share-6", name: "Launch Photography", owner: "Taylor Reed", role: "Editor", expires: "No expiry", type: "folder" },
];

export const createdShares: Share[] = [
  { id: "created-1", name: "Quarterly Report.pdf", owner: "Alex Morgan", role: "Viewer", expires: "Dec 31, 2026", type: "pdf" },
  { id: "created-2", name: "Brand Assets", owner: "Alex Morgan", role: "Editor", expires: "No expiry", type: "folder" },
  { id: "created-3", name: "Team Handbook.docx", owner: "Alex Morgan", role: "Viewer", expires: "Dec 10, 2026", expiresAt: "2026-12-10", type: "document", coverTheme: "community" },
  { id: "created-4", name: "Monthly Metrics.xlsx", owner: "Alex Morgan", role: "Editor", expires: "Jan 15, 2027", expiresAt: "2027-01-15", type: "spreadsheet", coverTheme: "analytics" },
  { id: "created-5", name: "Service Proposal.pdf", owner: "Alex Morgan", role: "Viewer", expires: "No expiry", type: "pdf" },
  { id: "created-6", name: "Research Library", owner: "Alex Morgan", role: "Editor", expires: "Mar 1, 2027", expiresAt: "2027-03-01", type: "folder" },
];

export const groups: Group[] = [
  { id: "design", name: "Design Studio", description: "Creative assets and campaign work", role: "Owner", members: 4, resourceCount: 0, lastActivity: "Today, 09:20", accent: "#2563EB" },
  { id: "marketing", name: "Marketing Team", description: "Campaign planning and performance", role: "Admin", members: 4, resourceCount: 0, lastActivity: "Today, 08:42", accent: "#F97316" },
  { id: "operations", name: "Operations", description: "Shared processes and procedures", role: "Viewer", members: 3, resourceCount: 0, lastActivity: "Yesterday", accent: "#16A34A" },
  { id: "product", name: "Product Council", description: "Roadmaps, research and product decisions", role: "Editor", members: 2, resourceCount: 0, lastActivity: "Nov 30", accent: "#0F766E" },
  { id: "customer-success", name: "Customer Success", description: "Customer education and service playbooks", role: "Viewer", members: 2, resourceCount: 0, lastActivity: "Nov 28", accent: "#D97706" },
];

export const groupMembers: GroupMember[] = [
  { id: "design-1", groupId: "design", name: "Alex Morgan", role: "Owner", status: "Active", lastActive: "Now" },
  { id: "design-2", groupId: "design", name: "Jamie Chen", role: "Editor", status: "Active", lastActive: "12 min ago" },
  { id: "design-3", groupId: "design", name: "Riley Park", role: "Admin", status: "Active", lastActive: "Today" },
  { id: "design-4", groupId: "design", name: "Taylor Reed", role: "Viewer", status: "Invited", lastActive: "Invitation pending" },
  { id: "marketing-1", groupId: "marketing", name: "Alex Morgan", role: "Admin", status: "Active", lastActive: "Now" },
  { id: "marketing-2", groupId: "marketing", name: "Morgan Lee", role: "Owner", status: "Active", lastActive: "1 hour ago" },
  { id: "marketing-3", groupId: "marketing", name: "Jamie Chen", role: "Editor", status: "Active", lastActive: "Today" },
  { id: "marketing-4", groupId: "marketing", name: "Casey Patel", role: "Viewer", status: "Invited", lastActive: "Invitation pending" },
  { id: "operations-1", groupId: "operations", name: "Alex Morgan", role: "Viewer", status: "Active", lastActive: "Yesterday" },
  { id: "operations-2", groupId: "operations", name: "Taylor Reed", role: "Owner", status: "Active", lastActive: "Today" },
  { id: "operations-3", groupId: "operations", name: "Jordan Kim", role: "Editor", status: "Active", lastActive: "Yesterday" },
  { id: "product-1", groupId: "product", name: "Alex Morgan", role: "Editor", status: "Active", lastActive: "Now" },
  { id: "product-2", groupId: "product", name: "Casey Patel", role: "Owner", status: "Active", lastActive: "Today" },
  { id: "customer-success-1", groupId: "customer-success", name: "Alex Morgan", role: "Viewer", status: "Active", lastActive: "Yesterday" },
  { id: "customer-success-2", groupId: "customer-success", name: "Morgan Lee", role: "Owner", status: "Active", lastActive: "Today" },
];

export const activityEvents: ActivityEvent[] = [
  { id: "activity-1", actor: "Alex Morgan", action: "Uploaded", resource: "Quarterly Report.pdf", time: "12 min ago", details: "Added to My Drive", type: "upload" },
  { id: "activity-2", actor: "Jamie Chen", action: "Shared", resource: "Project Plan.docx", time: "1 hour ago", details: "Editor access granted", type: "share" },
  { id: "activity-3", actor: "Alex Morgan", action: "Created", resource: "Research Library", time: "Yesterday", details: "New folder in My Drive", type: "create" },
  { id: "activity-4", actor: "Morgan Lee", action: "Updated", resource: "Spring Campaign Brief.docx", time: "Yesterday", details: "Marketing Team workspace", type: "upload", groupId: "marketing" },
  { id: "activity-5", actor: "Alex Morgan", action: "Restored", resource: "Archive 2025.zip", time: "Nov 29", details: "Restored to My Drive", type: "restore" },
  { id: "activity-6", actor: "Riley Park", action: "Invited", resource: "Taylor Reed", time: "Nov 28", details: "Design Studio membership", type: "group", groupId: "design" },
  { id: "activity-7", actor: "Alex Morgan", action: "Published", resource: "Service Proposal.pdf", time: "Nov 27", details: "Public download enabled", type: "publish" },
  { id: "activity-8", actor: "Jamie Chen", action: "Uploaded", resource: "Workspace Cover.jpg", time: "Nov 26", details: "Design Studio workspace", type: "upload", groupId: "design" },
  { id: "activity-9", actor: "Alex Morgan", action: "Revoked", resource: "Client Workshop share", time: "Nov 25", details: "Share access removed", type: "share" },
  { id: "activity-10", actor: "System", action: "Verified", resource: "New sign-in", time: "Nov 24", details: "Successful security check", type: "security" },
  { id: "activity-11", actor: "Morgan Lee", action: "Updated", resource: "Team Handbook.docx", time: "Nov 23", details: "Product Council workspace", type: "upload", groupId: "product" },
  { id: "activity-12", actor: "Alex Morgan", action: "Changed", resource: "Password", time: "Nov 22", details: "Account security settings updated", type: "security" },
];

export const notifications: NotificationItem[] = [
  { id: "notification-1", title: "Jamie shared Project Plan.docx", message: "You have Editor access.", time: "12 min ago", href: "/app/shared-with-me", read: false },
  { id: "notification-2", title: "Invitation to Marketing Team", message: "Your group invitation is ready to review.", time: "2 hours ago", href: "/app/groups/marketing", read: false },
  { id: "notification-3", title: "Quarterly Budget.xlsx expires soon", message: "The share from Jamie Chen expires tomorrow.", time: "Yesterday", href: "/app/shared-with-me", read: false },
  { id: "notification-4", title: "New sign-in detected", message: "A successful sign-in was recorded for your account.", time: "Nov 29", href: "/app/settings/security", read: true },
  { id: "notification-5", title: "Taylor joined Design Studio", message: "Group membership was updated.", time: "Nov 28", href: "/app/groups/design", read: true },
  { id: "notification-6", title: "Public link created", message: "Service Proposal.pdf is now published.", time: "Nov 27", href: "/app/shared-by-me", read: true },
];

export const dashboardStorageSeries: StoragePoint[] = [
  { label: "Jul", value: 51 },
  { label: "Aug", value: 57 },
  { label: "Sep", value: 63 },
  { label: "Oct", value: 68 },
  { label: "Nov", value: 77 },
  { label: "Dec", value: 84 },
];

export const adminStorageSeries: StoragePoint[] = [
  { label: "Jul", value: 214 },
  { label: "Aug", value: 221 },
  { label: "Sep", value: 232 },
  { label: "Oct", value: 241 },
  { label: "Nov", value: 250 },
  { label: "Dec", value: 256 },
];

export const adminUsers: AdminUser[] = [
  { id: "user-1", name: "Alex Morgan", email: "alex.morgan@example.test", role: "user", status: "Active", storageGb: 84.2, lastActive: "Now" },
  { id: "user-2", name: "Jamie Chen", email: "jamie.chen@example.test", role: "user", status: "Active", storageGb: 42.8, lastActive: "12 min ago" },
  { id: "user-3", name: "Morgan Lee", email: "morgan.lee@example.test", role: "user", status: "Active", storageGb: 18.4, lastActive: "1 hour ago" },
  { id: "user-4", name: "Riley Park", email: "riley.park@example.test", role: "user", status: "Unverified", storageGb: 0.4, lastActive: "Yesterday" },
  { id: "user-5", name: "Taylor Reed", email: "taylor.reed@example.test", role: "user", status: "Active", storageGb: 67.1, lastActive: "Today" },
  { id: "user-6", name: "Casey Patel", email: "casey.patel@example.test", role: "user", status: "Active", storageGb: 11.6, lastActive: "2 days ago" },
  { id: "user-7", name: "Jordan Kim", email: "jordan.kim@example.test", role: "user", status: "Suspended", storageGb: 28.9, lastActive: "Nov 25" },
  { id: "user-8", name: "VaultSpace Admin", email: "admin@example.test", role: "system_admin", status: "Active", storageGb: 2.2, lastActive: "Now" },
];

export const auditEvents: AuditEvent[] = [
  { id: "audit-1", actor: "VaultSpace Admin", action: "Updated platform quota defaults", scope: "Platform settings", time: "Today, 09:45", result: "Success" },
  { id: "audit-2", actor: "Alex Morgan", action: "Changed account password", scope: "Account security", time: "Today, 08:10", result: "Success" },
  { id: "audit-3", actor: "Jamie Chen", action: "Created direct share", scope: "Sharing", time: "Yesterday, 16:22", result: "Success" },
  { id: "audit-4", actor: "VaultSpace Admin", action: "Reviewed unverified account", scope: "User management", time: "Yesterday, 14:02", result: "Success" },
  { id: "audit-5", actor: "Morgan Lee", action: "Revoked share access", scope: "Sharing", time: "Nov 30, 11:38", result: "Success" },
  { id: "audit-6", actor: "Riley Park", action: "Failed sign-in attempt", scope: "Authentication", time: "Nov 29, 22:15", result: "Review" },
  { id: "audit-7", actor: "VaultSpace Admin", action: "Changed public publishing policy", scope: "Platform settings", time: "Nov 29, 15:10", result: "Success" },
  { id: "audit-8", actor: "Taylor Reed", action: "Accepted group invitation", scope: "Group membership", time: "Nov 28, 13:06", result: "Success" },
  { id: "audit-9", actor: "Alex Morgan", action: "Published a public resource", scope: "Publishing", time: "Nov 27, 10:34", result: "Success" },
  { id: "audit-10", actor: "VaultSpace Admin", action: "Reviewed storage capacity alert", scope: "Platform health", time: "Nov 26, 17:20", result: "Success" },
  { id: "audit-11", actor: "Casey Patel", action: "Failed sign-in attempt", scope: "Authentication", time: "Nov 25, 07:55", result: "Review" },
  { id: "audit-12", actor: "VaultSpace Admin", action: "Suspended account access", scope: "User management", time: "Nov 24, 12:40", result: "Success" },
];

export const sessions: SessionItem[] = [
  { id: "session-1", device: "Windows desktop", browser: "Chrome", location: "Current device", lastActive: "Now", current: true },
  { id: "session-2", device: "MacBook Pro", browser: "Safari", location: "Vancouver, CA", lastActive: "Yesterday", current: false },
  { id: "session-3", device: "iPhone", browser: "Mobile Safari", location: "Vancouver, CA", lastActive: "Nov 28", current: false },
];

export const loginHistory: LoginRecord[] = [
  { id: "login-1", device: "Windows desktop · Chrome", location: "Current device", time: "Today, 09:12", result: "Success" },
  { id: "login-2", device: "MacBook Pro · Safari", location: "Vancouver, CA", time: "Yesterday, 18:42", result: "Success" },
  { id: "login-3", device: "iPhone · Mobile Safari", location: "Vancouver, CA", time: "Nov 28, 08:10", result: "Success" },
  { id: "login-4", device: "Unknown browser", location: "Unrecognized location", time: "Nov 26, 22:15", result: "Failed" },
];

export const defaultPreferences: UserPreferences = {
  theme: "Light",
  sidebarCollapsed: false,
  defaultView: "List",
  language: "English",
  timezone: "America/Vancouver",
  notificationsEnabled: true,
};

export const platformSettings: PlatformSettings = {
  registrationEnabled: true,
  publicPublishingEnabled: true,
  maxUploadSizeGb: 10,
  defaultQuotaGb: 200,
  retentionDays: 30,
  maintenanceMode: false,
};

export const publicFiles: PublicFile[] = [
  { slug: "quarterly-report", name: "Quarterly Performance Report.pdf", type: "PDF", size: "8.4 MB", sizeBytes: 8808038, publisher: "VaultSpace Research", publishedAt: "2026-11-29", description: "A concise review of public product milestones and priorities for the quarter.", download: true, featured: true, coverTheme: "blueprint" },
  { slug: "launch-banner", name: "Product Launch Artwork.png", type: "Image", size: "3.6 MB", sizeBytes: 3774874, publisher: "VaultSpace Design", publishedAt: "2026-11-27", description: "Approved campaign artwork prepared for public product announcements.", download: true, featured: true, coverTheme: "campaign" },
  { slug: "brand-guide", name: "Brand Guidelines.pdf", type: "PDF", size: "12.1 MB", sizeBytes: 12687770, publisher: "VaultSpace Design", publishedAt: "2026-11-24", description: "Logo use, typography, color and layout guidance for the VaultSpace brand.", download: false, featured: true, coverTheme: "brand" },
  { slug: "city-guide", name: "City Guide.docx", type: "Document", size: "2.3 MB", sizeBytes: 2411725, publisher: "Community Council", publishedAt: "2026-11-22", description: "A practical guide to community venues, public services and local resources.", download: true, coverTheme: "community" },
  { slug: "product-overview", name: "VaultSpace Product Overview.pdf", type: "PDF", size: "5.8 MB", sizeBytes: 6081740, publisher: "VaultSpace Product", publishedAt: "2026-11-20", description: "An introduction to the product pillars and the public discovery experience.", download: true, coverTheme: "product" },
  { slug: "workshop-photo", name: "Community Workshop.jpg", type: "Image", size: "4.2 MB", sizeBytes: 4404019, publisher: "Community Council", publishedAt: "2026-11-18", description: "A selected image from a public community learning workshop.", download: false, coverTheme: "gallery" },
  { slug: "onboarding-checklist", name: "Getting Started Checklist.docx", type: "Document", size: "640 KB", sizeBytes: 655360, publisher: "VaultSpace Support", publishedAt: "2026-11-16", description: "A step-by-step checklist for organizing a new digital workspace.", download: true, coverTheme: "checklist" },
  { slug: "sustainability-report", name: "Community Sustainability Brief.pdf", type: "PDF", size: "3.1 MB", sizeBytes: 3250586, publisher: "Community Council", publishedAt: "2026-11-14", description: "Public findings and practical recommendations from a local sustainability project.", download: true, coverTheme: "nature" },
  { slug: "dashboard-template", name: "Usage Dashboard Template.xlsx", type: "Spreadsheet", size: "920 KB", sizeBytes: 942080, publisher: "VaultSpace Product", publishedAt: "2026-11-12", description: "A reusable spreadsheet layout for tracking a team's own public project metrics.", download: true, coverTheme: "analytics" },
  { slug: "icon-library", name: "Interface Icon Set.zip", type: "Archive", size: "18.6 MB", sizeBytes: 19503513, publisher: "VaultSpace Design", publishedAt: "2026-11-10", description: "A packaged set of approved interface icons and related usage notes.", download: false, coverTheme: "icons" },
  { slug: "event-archive", name: "Public Events Collection.zip", type: "Archive", size: "26.4 MB", sizeBytes: 27682406, publisher: "Community Council", publishedAt: "2026-11-08", description: "A downloadable archive of materials from recent public learning events.", download: true, coverTheme: "archive" },
  { slug: "research-summary", name: "File Discovery Research.docx", type: "Document", size: "1.7 MB", sizeBytes: 1782579, publisher: "VaultSpace Research", publishedAt: "2026-11-05", description: "A summary of public research on making shared resources easier to find.", download: true, coverTheme: "research" },
];

export const publicCollections: PublicCollection[] = [
  { slug: "brand-resources", name: "Brand Resources", description: "Approved visual identity, campaign artwork and reusable assets.", coverTheme: "brand", fileSlugs: ["brand-guide", "launch-banner", "icon-library"] },
  { slug: "community-guides", name: "Community Guides", description: "Public guides and practical resources curated by local teams.", coverTheme: "community", fileSlugs: ["city-guide", "workshop-photo", "sustainability-report"] },
  { slug: "product-starter-kit", name: "Product Starter Kit", description: "A clear introduction to VaultSpace and a checklist for getting started.", coverTheme: "product", fileSlugs: ["product-overview", "onboarding-checklist", "quarterly-report"] },
  { slug: "team-templates", name: "Team Templates", description: "Reusable planning and research material for organized team work.", coverTheme: "analytics", fileSlugs: ["dashboard-template", "research-summary", "onboarding-checklist", "quarterly-report"] },
];
