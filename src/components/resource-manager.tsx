"use client";

import { useMemo, useEffect, useState } from "react";
import {
  Grid2X2,
  List,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Search,
  Share2,
  ShieldCheck,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { mockService } from "@/lib/mock-service";
import type { Resource } from "@/lib/types";
import { useAppShell } from "./app-shell";
import { EmptyState, Modal, PageHeader, ResourcePreview, StatusBadge, TypeIcon } from "./ui";

type Scope = "drive" | "recent" | "starred" | "trash" | "search";
type ManagerModal = "folder" | "upload" | "rename" | "delete" | "share" | "permanent-delete" | null;

function sizeInBytes(resource: Resource): number {
  if (resource.sizeBytes !== undefined) return resource.sizeBytes;
  const match = resource.size.match(/^([\d.]+)\s*(KB|MB|GB|B)$/i);
  if (!match) return 0;
  const value = Number(match[1]);
  const unit = match[2].toUpperCase();
  return value * (unit === "GB" ? 1024 ** 3 : unit === "MB" ? 1024 ** 2 : unit === "KB" ? 1024 : 1);
}

function sortTimestamp(resource: Resource, order: number): number {
  return resource.modifiedAt ? Date.parse(resource.modifiedAt) : -order;
}

function getSharingVariant(sharing: Resource["sharing"]): "private" | "shared" | "public" {
  if (sharing === "Public") return "public";
  if (sharing === "Shared") return "shared";
  return "private";
}

export function ResourceManager({
  scope = "drive",
  initialQuery = "",
}: {
  scope?: Scope;
  initialQuery?: string;
}) {
  const { refreshNotifications } = useAppShell();
  const [, setVersion] = useState(0);
  const [view, setView] = useState<"list" | "grid">("list");
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState("modified");
  const [selected, setSelected] = useState<string[]>([]);
  const [details, setDetails] = useState<Resource | null>(null);
  const [modal, setModal] = useState<ManagerModal>(null);
  const [folderName, setFolderName] = useState("");
  const [renameName, setRenameName] = useState("");
  const [shareRecipient, setShareRecipient] = useState("");
  const [shareRole, setShareRole] = useState<"Viewer" | "Editor">("Viewer");
  const [shareExpiry, setShareExpiry] = useState("");
  const [formError, setFormError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [uploading, setUploading] = useState<{ id: string; name: string; progress: number }[]>([]);

  useEffect(() => {
    const preferredView = mockService.getPreferences().defaultView === "Grid" ? "grid" : "list";
    setView(preferredView);
  }, []);

  const refresh = () => setVersion((value) => value + 1);
  const all = scope === "drive" ? mockService.getPersonalResources() : mockService.getResources();
  const resources = useMemo(() => {
    let result = all.filter((item) => !item.trashed);
    if (scope === "starred") result = result.filter((item) => item.starred);
    if (scope === "trash") result = all.filter((item) => item.trashed);
    if (scope === "search" && !query.trim()) result = [];
    if (query.trim()) {
      const normalizedQuery = query.trim().toLocaleLowerCase();
      result = result.filter((item) => `${item.name} ${item.owner}`.toLocaleLowerCase().includes(normalizedQuery));
    }

    if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "size") result = [...result].sort((a, b) => sizeInBytes(b) - sizeInBytes(a));
    if (sort === "modified") {
      result = [...result].sort((a, b) => sortTimestamp(b, all.indexOf(b)) - sortTimestamp(a, all.indexOf(a)));
    }
    return result;
  }, [all, scope, query, sort]);

  const toggleSelected = (id: string) => {
    setSelected((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  };

  const openRename = (resource: Resource) => {
    setDetails(resource);
    setRenameName(resource.name);
    setModal("rename");
  };

  const openShare = (resource: Resource) => {
    setDetails(resource);
    setShareRecipient("");
    setShareRole("Viewer");
    setShareExpiry("");
    setFormError("");
    setModal("share");
  };

  const submitUpload = (files: FileList | null) => {
    if (!files) return;
    const entries = Array.from(files).map((file, index) => ({ id: `${Date.now()}-${index}`, name: file.name, progress: 0 }));
    setUploading(entries);
    entries.forEach((entry, index) => {
      window.setTimeout(() => {
        setUploading((items) => items.map((item) => item.id === entry.id ? { ...item, progress: 100 } : item));
        mockService.addUploadedResource(entry.name);
        refresh();
      }, 700 + index * 350);
    });
  };

  const handleShare = () => {
    if (!details) return;
    const recipient = shareRecipient.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
      setFormError("Enter a valid email address.");
      return;
    }
    mockService.createShare({
      name: details.name,
      recipient,
      role: shareRole,
      expires: shareExpiry || "No expiry",
      type: details.type,
      coverTheme: details.coverTheme,
    });
    refreshNotifications();
    setFeedback(`Share created for ${recipient}.`);
    setModal(null);
  };

  const title = scope === "starred" ? "Starred" : scope === "trash" ? "Recycle Bin" : scope === "search" ? "Search results" : scope === "recent" ? "Recent" : "My Drive";
  const description = scope === "drive"
    ? "Your personal files and folders"
    : scope === "recent"
      ? "Files you recently worked with"
      : scope === "starred"
        ? "Quick access to your starred resources"
        : scope === "trash"
          ? "Restore deleted items or permanently remove them"
          : query.trim() ? `Matches for “${query.trim()}”` : "Search resources available to your account";

  return (
    <>
      <PageHeader
        eyebrow={scope === "trash" ? "Recovery" : "Your workspace"}
        title={title}
        description={`${description} · ${resources.length} ${resources.length === 1 ? "item" : "items"}`}
        actions={scope !== "trash" ? <>
          <button className="button secondary" onClick={() => setModal("folder")}><Plus size={17} /> New folder</button>
          <button className="button primary" onClick={() => setModal("upload")}><Upload size={17} /> Upload</button>
        </> : undefined}
      />

      {feedback && <p className="inline-feedback" role="status">{feedback}</p>}

      {selected.length > 0 && (
        <div className="selection-toolbar">
          <strong>{selected.length} selected</strong>
          {scope === "trash" ? (
            <>
              <button onClick={() => { mockService.restoreResources(selected); setSelected([]); setFeedback("Selected items restored."); refresh(); }}><RotateCcw size={15} /> Restore</button>
              <button className="danger-text" onClick={() => setModal("permanent-delete")}><Trash2 size={15} /> Delete permanently</button>
            </>
          ) : (
            <>
              <button onClick={() => { mockService.deleteResources(selected); setSelected([]); setFeedback("Selected items moved to the Recycle Bin."); refresh(); }}><Trash2 size={15} /> Delete</button>
              <button onClick={() => { mockService.setStarred(selected, true); setSelected([]); setFeedback("Selected items starred."); refresh(); }}><Star size={15} /> Star</button>
            </>
          )}
          <button className="toolbar-close" aria-label="Clear selection" onClick={() => setSelected([])}><X size={16} /></button>
        </div>
      )}

      <div className="resource-toolbar">
        <label className="scope-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${title.toLowerCase()}`} aria-label={`Search ${title}`} /></label>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort resources">
          <option value="modified">Modified</option>
          <option value="name">Name</option>
          <option value="size">Size</option>
        </select>
        <button className={`icon-button ${view === "grid" ? "selected" : ""}`} aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}><Grid2X2 size={18} /></button>
        <button className={`icon-button ${view === "list" ? "selected" : ""}`} aria-label="List view" aria-pressed={view === "list"} onClick={() => setView("list")}><List size={18} /></button>
      </div>

      {resources.length === 0 ? (
        <EmptyState
          title={scope === "trash" ? "Recycle Bin is empty" : scope === "search" && !query.trim() ? "Search your workspace" : "No resources found"}
          text={scope === "trash" ? "Deleted items in this scope will appear here." : scope === "search" && !query.trim() ? "Enter a name or owner in the search field above." : "Try another search or add a new folder."}
          action={scope === "search" && query.trim() ? <button className="button secondary" onClick={() => setQuery("")}>Clear search</button> : undefined}
        />
      ) : view === "list" ? (
        <div className={`resource-table ${scope === "trash" ? "resource-table-trash" : ""}`}>
          <div className="resource-row resource-header">
            <span></span><span>Name</span><span>Owner</span><span>Modified</span><span>Size</span><span>Sharing</span><span></span>
          </div>
          {resources.map((resource) => (
            <div className="resource-row" key={resource.id}>
              <label className="check-label"><input type="checkbox" checked={selected.includes(resource.id)} onChange={() => toggleSelected(resource.id)} aria-label={`Select ${resource.name}`} /></label>
              <button className="resource-name" onClick={() => setDetails(resource)}><TypeIcon type={resource.type} /><span>{resource.name}</span></button>
              <span>{resource.owner}</span>
              <span>{resource.modified}</span>
              <span>{resource.size}</span>
              <span><StatusBadge variant={getSharingVariant(resource.sharing)}>{resource.sharing}</StatusBadge></span>
              <div className="row-actions">
                <button className={`icon-button resource-star ${resource.starred ? "starred" : ""}`} aria-label={`${resource.starred ? "Remove star from" : "Star"} ${resource.name}`} aria-pressed={resource.starred} onClick={() => { mockService.toggleStar(resource.id); refresh(); }}>
                  <Star size={15} fill={resource.starred ? "currentColor" : "none"} />
                </button>
                <button className="icon-button" aria-label={`Actions for ${resource.name}`} onClick={() => openRename(resource)}><MoreHorizontal size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={`resource-grid ${scope === "trash" ? "resource-grid-trash" : ""}`}>
          {resources.map((resource) => (
            <article className="resource-card" key={resource.id}>
              <label className="card-check"><input type="checkbox" checked={selected.includes(resource.id)} onChange={() => toggleSelected(resource.id)} aria-label={`Select ${resource.name}`} /></label>
              <button className="card-main" onClick={() => setDetails(resource)}>
                <ResourcePreview type={resource.type} theme={resource.coverTheme} name={resource.name} />
                <strong>{resource.name}</strong>
                <span className="resource-card-meta">{resource.owner} · {resource.modified}</span>
                <span className="resource-card-state"><StatusBadge variant={getSharingVariant(resource.sharing)}>{resource.sharing}</StatusBadge><span>{resource.size}</span></span>
              </button>
              <button className={`icon-button card-star ${resource.starred ? "starred" : ""}`} aria-label={`${resource.starred ? "Remove star from" : "Star"} ${resource.name}`} aria-pressed={resource.starred} onClick={() => { mockService.toggleStar(resource.id); refresh(); }}>
                <Star size={15} fill={resource.starred ? "currentColor" : "none"} />
              </button>
              <button className="icon-button card-more" aria-label={`Actions for ${resource.name}`} onClick={() => openRename(resource)}><MoreHorizontal size={18} /></button>
            </article>
          ))}
        </div>
      )}

      {details && !modal && (
        <aside className="details-panel" aria-label="Resource details">
          <div className="details-header"><h2>Details</h2><button className="icon-button" aria-label="Close details" onClick={() => setDetails(null)}><X size={18} /></button></div>
          <ResourcePreview type={details.type} theme={details.coverTheme} name={details.name} />
          <h3>{details.name}</h3>
          <dl>
            <div><dt>Owner</dt><dd>{details.owner}</dd></div>
            <div><dt>Type</dt><dd>{details.type}</dd></div>
            <div><dt>Size</dt><dd>{details.size}</dd></div>
            <div><dt>Modified</dt><dd>{details.modified}</dd></div>
            <div><dt>Sharing</dt><dd><StatusBadge variant={getSharingVariant(details.sharing)}>{details.sharing}</StatusBadge></dd></div>
            <div><dt>Protection</dt><dd><StatusBadge variant={details.protected ? "protected" : "neutral"}>{details.protected ? "Protected" : "Standard"}</StatusBadge></dd></div>
          </dl>
          <div className="details-actions">
            {scope === "trash" ? (
              <>
                <button className="button secondary" onClick={() => { mockService.restoreResources([details.id]); setFeedback(`${details.name} restored.`); setDetails(null); refresh(); }}><RotateCcw size={15} /> Restore</button>
                <button className="button danger" onClick={() => setModal("permanent-delete")}><Trash2 size={15} /> Delete permanently</button>
              </>
            ) : (
              <>
                <button className="button secondary" onClick={() => openRename(details)}>Rename</button>
                <button className="button secondary" onClick={() => openShare(details)}><Share2 size={15} /> Share</button>
                <button className="button secondary" onClick={() => { mockService.toggleProtection(details.id); setDetails(mockService.getResource(details.id) ?? null); setFeedback("Protection setting updated."); refresh(); }}><ShieldCheck size={15} /> {details.protected ? "Unprotect" : "Protect"}</button>
                <button className="button danger" onClick={() => setModal("delete")}><Trash2 size={15} /> Delete</button>
              </>
            )}
          </div>
        </aside>
      )}

      <Modal open={modal === "folder"} title="Create folder" onClose={() => setModal(null)}>
        <div className="modal-body">
          <label className="field"><span>Folder name</span><input value={folderName} onChange={(event) => setFolderName(event.target.value)} placeholder="Untitled folder" /></label>
        </div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button primary" disabled={!folderName.trim()} onClick={() => { mockService.createFolder(folderName.trim()); setFolderName(""); setModal(null); setFeedback("Folder created."); refresh(); }}>Create folder</button></div>
      </Modal>

      <Modal open={modal === "upload"} title="Upload files" onClose={() => setModal(null)}>
        <div className="modal-body">
          <label className="dropzone"><Upload size={28} /><strong>Choose files or drop them here</strong><span>Mock upload, no file leaves this browser</span><input type="file" multiple onChange={(event) => submitUpload(event.currentTarget.files)} /></label>
          {uploading.map((item) => <div className="upload-item" key={item.id}><div><strong>{item.name}</strong><span>{item.progress === 100 ? "Completed" : `${item.progress}%`}</span></div><progress value={item.progress} max="100" /></div>)}
        </div>
        <div className="modal-footer"><button className="button primary" onClick={() => setModal(null)}>Done</button></div>
      </Modal>

      <Modal open={modal === "rename"} title="Rename resource" onClose={() => setModal(null)}>
        <div className="modal-body"><label className="field"><span>Name</span><input value={renameName} onChange={(event) => setRenameName(event.target.value)} /></label></div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button primary" disabled={!renameName.trim() || !details} onClick={() => { if (!details) return; mockService.renameResource(details.id, renameName.trim()); setDetails(mockService.getResource(details.id) ?? null); setModal(null); setFeedback("Resource renamed."); refresh(); }}>Save</button></div>
      </Modal>

      <Modal open={modal === "delete"} title="Move to Recycle Bin" onClose={() => setModal(null)}>
        <div className="modal-body"><p>{details?.name} will be moved to the Recycle Bin. It can be restored later.</p></div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button danger" onClick={() => { if (!details) return; mockService.deleteResources([details.id]); setFeedback(`${details.name} moved to the Recycle Bin.`); setDetails(null); setModal(null); refresh(); }}>Move to trash</button></div>
      </Modal>

      <Modal open={modal === "permanent-delete"} title="Delete permanently?" onClose={() => setModal(null)}>
        <div className="modal-body"><p>This permanently deletes {selected.length > 0 ? `${selected.length} selected items` : details?.name}. This action cannot be undone.</p></div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button danger" onClick={() => { const ids = selected.length ? selected : details ? [details.id] : []; mockService.permanentDelete(ids); setSelected([]); setDetails(null); setModal(null); setFeedback("Selected items permanently deleted."); refresh(); }}>Delete permanently</button></div>
      </Modal>

      <Modal open={modal === "share"} title="Share resource" onClose={() => setModal(null)}>
        <div className="modal-body">
          <label className="field"><span>People or email</span><input value={shareRecipient} onChange={(event) => { setShareRecipient(event.target.value); setFormError(""); }} placeholder="name@example.com" /></label>
          {formError && <p className="field-error" role="alert">{formError}</p>}
          <div className="form-grid"><label className="field"><span>Permission</span><select value={shareRole} onChange={(event) => setShareRole(event.target.value === "Editor" ? "Editor" : "Viewer")}><option>Viewer</option><option>Editor</option></select></label><label className="field"><span>Expiration</span><input type="date" value={shareExpiry} onChange={(event) => setShareExpiry(event.target.value)} /></label></div>
        </div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button primary" onClick={handleShare}>Create share</button></div>
      </Modal>
    </>
  );
}
