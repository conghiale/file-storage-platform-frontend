"use client";

import { useMemo, useState } from "react";
import { Grid2X2, List, MoreHorizontal, Plus, Search, Star, Upload, X } from "lucide-react";
import { mockService } from "@/lib/mock-service";
import type { Resource } from "@/lib/types";
import { EmptyState, Modal, TypeIcon } from "./ui";

type Scope = "drive" | "recent" | "starred" | "trash" | "search";

export function ResourceManager({ scope = "drive" }: { scope?: Scope }) {
  const [, setVersion] = useState(0);
  const [view, setView] = useState<"list" | "grid">("list");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("modified");
  const [selected, setSelected] = useState<string[]>([]);
  const [details, setDetails] = useState<Resource | null>(null);
  const [modal, setModal] = useState<"folder" | "upload" | "rename" | "delete" | "share" | null>(null);
  const [folderName, setFolderName] = useState("");
  const [renameName, setRenameName] = useState("");
  const [uploading, setUploading] = useState<{ name: string; progress: number }[]>([]);

  const refresh = () => setVersion((value) => value + 1);
  const all = mockService.getResources();
  const resources = useMemo(() => {
    let result = all.filter((item) => !item.trashed);
    if (scope === "starred") result = result.filter((item) => item.starred);
    if (scope === "trash") result = all.filter((item) => item.trashed);
    if (query) result = result.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "size") result = [...result].sort((a, b) => b.size.length - a.size.length);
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

  const submitUpload = (files: FileList | null) => {
    if (!files) return;
    const entries = Array.from(files).map((file) => ({ name: file.name, progress: 0 }));
    setUploading(entries);
    entries.forEach((entry, index) => {
      window.setTimeout(() => {
        setUploading((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, progress: 100 } : item));
        mockService.addUploadedResource(entry.name);
        refresh();
      }, 700 + index * 350);
    });
  };

  const title = scope === "starred" ? "Starred" : scope === "trash" ? "Recycle Bin" : scope === "search" ? "Search results" : scope === "recent" ? "Recent" : "My Drive";

  return (
    <>
      <div className="page-heading">
        <div>
          {scope === "drive" && <div className="breadcrumb">My Drive <span>/</span></div>}
          <h1>{title}</h1>
          <p>{resources.length} items</p>
        </div>
        {scope !== "trash" && (
          <div className="heading-actions">
            <button className="button secondary" onClick={() => setModal("folder")}><Plus size={17} /> New folder</button>
            <button className="button primary" onClick={() => setModal("upload")}><Upload size={17} /> Upload</button>
          </div>
        )}
      </div>

      {selected.length > 0 && (
        <div className="selection-toolbar">
          <strong>{selected.length} selected</strong>
          {scope === "trash" ? (
            <>
              <button onClick={() => { mockService.restoreResources(selected); setSelected([]); refresh(); }}>Restore</button>
              <button className="danger-text" onClick={() => { mockService.permanentDelete(selected); setSelected([]); refresh(); }}>Delete permanently</button>
            </>
          ) : (
            <>
              <button onClick={() => { mockService.deleteResources(selected); setSelected([]); refresh(); }}>Delete</button>
              <button onClick={() => { mockService.toggleStar(selected[0]); setSelected([]); refresh(); }}>Star</button>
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
        <button className={`icon-button ${view === "grid" ? "selected" : ""}`} aria-label="Grid view" onClick={() => setView("grid")}><Grid2X2 size={18} /></button>
        <button className={`icon-button ${view === "list" ? "selected" : ""}`} aria-label="List view" onClick={() => setView("list")}><List size={18} /></button>
      </div>

      {resources.length === 0 ? (
        <EmptyState
          title={scope === "trash" ? "Recycle Bin is empty" : "No resources found"}
          text={scope === "trash" ? "Deleted items in this scope will appear here." : "Try another search or add a new folder."}
        />
      ) : view === "list" ? (
        <div className="resource-table">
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
              <span><span className={`status ${resource.sharing.toLowerCase()}`}>{resource.sharing}</span></span>
              <div className="row-actions">
                {resource.starred && <Star size={15} fill="#EAB308" className="star-icon" />}
                <button className="icon-button" aria-label={`Actions for ${resource.name}`} onClick={() => openRename(resource)}><MoreHorizontal size={18} /></button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="resource-grid">
          {resources.map((resource) => (
            <article className="resource-card" key={resource.id}>
              <label className="card-check"><input type="checkbox" checked={selected.includes(resource.id)} onChange={() => toggleSelected(resource.id)} aria-label={`Select ${resource.name}`} /></label>
              <button className="card-main" onClick={() => setDetails(resource)}>
                <div className="card-preview"><TypeIcon type={resource.type} size={38} /></div>
                <strong>{resource.name}</strong>
                <span>{resource.size} · {resource.modified}</span>
              </button>
              <button className="icon-button card-more" aria-label={`Actions for ${resource.name}`} onClick={() => openRename(resource)}><MoreHorizontal size={18} /></button>
            </article>
          ))}
        </div>
      )}

      {details && !modal && (
        <aside className="details-panel" aria-label="Resource details">
          <div className="details-header"><h2>Details</h2><button className="icon-button" aria-label="Close details" onClick={() => setDetails(null)}><X size={18} /></button></div>
          <div className="details-preview"><TypeIcon type={details.type} size={48} /></div>
          <h3>{details.name}</h3>
          <dl>
            <div><dt>Owner</dt><dd>{details.owner}</dd></div>
            <div><dt>Size</dt><dd>{details.size}</dd></div>
            <div><dt>Modified</dt><dd>{details.modified}</dd></div>
            <div><dt>Sharing</dt><dd>{details.sharing}</dd></div>
            <div><dt>Protection</dt><dd>{details.protected ? "Protected" : "Standard"}</dd></div>
          </dl>
          <div className="details-actions">
            <button className="button secondary" onClick={() => openRename(details)}>Rename</button>
            <button className="button secondary" onClick={() => setModal("share")}>Share</button>
            <button className="button danger" onClick={() => setModal("delete")}>Delete</button>
          </div>
        </aside>
      )}

      <Modal open={modal === "folder"} title="Create folder" onClose={() => setModal(null)}>
        <div className="modal-body">
          <label className="field"><span>Folder name</span><input value={folderName} onChange={(event) => setFolderName(event.target.value)} placeholder="Untitled folder" /></label>
        </div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button primary" disabled={!folderName.trim()} onClick={() => { mockService.createFolder(folderName.trim()); setFolderName(""); setModal(null); refresh(); }}>Create folder</button></div>
      </Modal>

      <Modal open={modal === "upload"} title="Upload files" onClose={() => setModal(null)}>
        <div className="modal-body">
          <label className="dropzone"><Upload size={28} /><strong>Choose files or drop them here</strong><span>Mock upload, no file leaves this browser</span><input type="file" multiple onChange={(event) => submitUpload(event.currentTarget.files)} /></label>
          {uploading.map((item) => <div className="upload-item" key={item.name}><div><strong>{item.name}</strong><span>{item.progress === 100 ? "Completed" : `${item.progress}%`}</span></div><progress value={item.progress} max="100" /></div>)}
        </div>
        <div className="modal-footer"><button className="button primary" onClick={() => setModal(null)}>Done</button></div>
      </Modal>

      <Modal open={modal === "rename"} title="Rename resource" onClose={() => setModal(null)}>
        <div className="modal-body"><label className="field"><span>Name</span><input value={renameName} onChange={(event) => setRenameName(event.target.value)} /></label></div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button primary" disabled={!renameName.trim() || !details} onClick={() => { if (details) mockService.renameResource(details.id, renameName.trim()); setModal(null); setDetails(null); refresh(); }}>Save</button></div>
      </Modal>

      <Modal open={modal === "delete"} title="Move to Recycle Bin" onClose={() => setModal(null)}>
        <div className="modal-body"><p>This resource will be moved to the Recycle Bin. It can be restored later.</p></div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button danger" onClick={() => { if (details) mockService.deleteResources([details.id]); setDetails(null); setModal(null); refresh(); }}>Move to trash</button></div>
      </Modal>

      <Modal open={modal === "share"} title="Share resource" onClose={() => setModal(null)}>
        <div className="modal-body">
          <label className="field"><span>People or email</span><input placeholder="name@example.com" /></label>
          <div className="form-grid"><label className="field"><span>Permission</span><select defaultValue="Viewer"><option>Viewer</option><option>Editor</option></select></label><label className="field"><span>Expiration</span><input type="date" /></label></div>
        </div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setModal(null)}>Cancel</button><button className="button primary" onClick={() => setModal(null)}>Send share</button></div>
      </Modal>
    </>
  );
}
