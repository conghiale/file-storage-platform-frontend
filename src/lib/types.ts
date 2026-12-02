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
