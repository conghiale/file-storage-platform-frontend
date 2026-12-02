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
}

export interface Share {
  id: string;
  name: string;
  owner: string;
  role: "Viewer" | "Editor";
  expires: string;
  type: ResourceType;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  role: "Owner" | "Admin" | "Editor" | "Viewer";
  members: number;
  accent: string;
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
