import type { Group, PublicCollection, PublicFile, Resource, Share } from "./types";

export const resources: Resource[] = [
  { id: "product-roadmap", name: "Product Roadmap", type: "folder", size: "12 items", owner: "Alex Morgan", modified: "Today, 10:32", sharing: "Private", starred: true },
  { id: "brand-assets", name: "Brand Assets", type: "folder", size: "28 items", owner: "Alex Morgan", modified: "Yesterday", sharing: "Shared", starred: false },
  { id: "contracts", name: "Contracts", type: "folder", size: "8 items", owner: "Alex Morgan", modified: "Nov 28", sharing: "Private", starred: false },
  { id: "quarterly-report", name: "Quarterly Report.pdf", type: "pdf", size: "8.4 MB", owner: "Alex Morgan", modified: "Today, 09:18", sharing: "Public", starred: true, protected: true },
  { id: "team-photo", name: "Team Workshop.jpg", type: "image", size: "4.2 MB", owner: "Alex Morgan", modified: "Yesterday", sharing: "Private", starred: false },
  { id: "project-plan", name: "Project Plan.docx", type: "document", size: "1.8 MB", owner: "Alex Morgan", modified: "Nov 29", sharing: "Shared", starred: true },
  { id: "budget-forecast", name: "Budget Forecast.xlsx", type: "spreadsheet", size: "2.1 MB", owner: "Alex Morgan", modified: "Nov 27", sharing: "Private", starred: false },
  { id: "design-package", name: "Design Package.zip", type: "archive", size: "36.7 MB", owner: "Alex Morgan", modified: "Nov 26", sharing: "Private", starred: false },
  { id: "campaign-results", name: "Campaign Results.pdf", type: "pdf", size: "6.3 MB", owner: "Alex Morgan", modified: "Nov 25", sharing: "Shared", starred: false },
  { id: "customer-list", name: "Customer Interview Notes.docx", type: "document", size: "920 KB", owner: "Alex Morgan", modified: "Nov 24", sharing: "Private", starred: true },
  { id: "launch-photo", name: "Launch Banner.png", type: "image", size: "3.6 MB", owner: "Alex Morgan", modified: "Nov 22", sharing: "Public", starred: false },
  { id: "archive-2025", name: "Archive 2025.zip", type: "archive", size: "82 MB", owner: "Alex Morgan", modified: "Nov 20", sharing: "Private", starred: false, trashed: true },
];

export const shares: Share[] = [
  { id: "share-1", name: "Project Plan.docx", owner: "Jamie Chen", role: "Editor", expires: "Dec 18, 2026", type: "document" },
  { id: "share-2", name: "Brand Guidelines.pdf", owner: "Morgan Lee", role: "Viewer", expires: "No expiry", type: "pdf" },
  { id: "share-3", name: "Client Workshop", owner: "Riley Park", role: "Editor", expires: "Jan 4, 2027", type: "folder" },
];

export const createdShares: Share[] = [
  { id: "created-1", name: "Quarterly Report.pdf", owner: "Alex Morgan", role: "Viewer", expires: "Dec 31, 2026", type: "pdf" },
  { id: "created-2", name: "Brand Assets", owner: "Alex Morgan", role: "Editor", expires: "No expiry", type: "folder" },
];

export const groups: Group[] = [
  { id: "design", name: "Design Studio", description: "Creative assets and campaign work", role: "Owner", members: 12, accent: "#2563EB" },
  { id: "marketing", name: "Marketing Team", description: "Campaign planning and performance", role: "Admin", members: 8, accent: "#F97316" },
  { id: "operations", name: "Operations", description: "Shared processes and procedures", role: "Viewer", members: 18, accent: "#16A34A" },
];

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
