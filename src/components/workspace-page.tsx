"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Activity,
  Bell,
  CheckCircle2,
  Clock3,
  FileStack,
  FileText,
  Folder,
  FolderPlus,
  HardDrive,
  LockKeyhole,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  Star,
  Trash2,
  TriangleAlert,
  Upload,
  Users,
} from "lucide-react";
import { mockService } from "@/lib/mock-service";
import type { ActivityEvent, ActivityType, Resource, Share } from "@/lib/types";
import { useAppShell } from "./app-shell";
import { ResourceManager } from "./resource-manager";
import {
  EmptyState,
  Modal,
  PageHeader,
  ResourcePreview,
  Sparkline,
  StatCard,
  StatusBadge,
  TypeIcon,
} from "./ui";

type SettingsMode = "profile" | "preferences" | "security";

export function WorkspacePage({ segments, query = "" }: { segments: string[]; query?: string }) {
  const path = segments.join("/");

  if (!path) return <Dashboard />;
  if (path.startsWith("drive")) return <ResourceManager scope="drive" />;
  if (path === "recent") return <ResourceManager scope="recent" />;
  if (path === "starred") return <ResourceManager scope="starred" />;
  if (path === "trash") return <ResourceManager scope="trash" />;
  if (path === "search") return <ResourceManager key={query} scope="search" initialQuery={query} />;
  if (path.startsWith("files/")) return <FileDetail resourceId={segments[1]} />;
  if (path === "shared-with-me") return <SharesPage mode="received" />;
  if (path === "shared-by-me") return <SharesPage mode="created" />;
  if (path === "groups") return <GroupsPage />;
  if (path.startsWith("groups/")) {
    if (path.endsWith("/settings")) return <GroupSettings groupId={segments[1]} />;
    return <GroupDetail groupId={segments[1]} />;
  }
  if (path === "activity") return <ActivityPage />;
  if (path === "notifications") return <NotificationsPage />;
  if (path === "settings/profile") return <SettingsPage mode="profile" />;
  if (path === "settings/preferences") return <SettingsPage mode="preferences" />;
  if (path === "settings/security") return <SettingsPage mode="security" />;
  return <EmptyState title="Page unavailable" text="This page could not be found in your authorized workspace." />;
}

function Dashboard() {
  const user = mockService.getCurrentUser();
  const [modal, setModal] = useState<"folder" | "upload" | null>(null);
  const [folderName, setFolderName] = useState("");
  const [uploadFiles, setUploadFiles] = useState<FileList | null>(null);
  const [formError, setFormError] = useState("");
  const [feedback, setFeedback] = useState("");
  
  const stats = mockService.getDashboardStats();
  const resources = mockService.getRecentResources(5);
  const events = mockService.getActivityEvents().slice(0, 5);
  const storageSeries = mockService.getDashboardStorageSeries();
  const fileTypes = mockService.getFileTypeBreakdown().filter((item) => item.count > 0);

  const handleCreateFolder = () => {
    const name = folderName.trim();
    if (!name) {
      setFormError("Folder name is required.");
      return;
    }
    mockService.addFolder(name);
    setFeedback(`Folder "${name}" created successfully.`);
    setModal(null);
    setFolderName("");
  };

  const handleUpload = () => {
    if (!uploadFiles || uploadFiles.length === 0) {
      setFormError("Select at least one file to upload.");
      return;
    }
    Array.from(uploadFiles).forEach((file) => {
      mockService.addUploadedResource(file.name);
    });
    setFeedback(`${uploadFiles.length} file(s) uploaded successfully.`);
    setModal(null);
    setUploadFiles(null);
  };

  return (
    <>
      <PageHeader
        eyebrow="Workspace overview"
        title={`Good morning, ${user.name.split(" ")[0]}`}
        description="A clear view of your storage, shared work and recent activity."
        actions={<>
          <button className="button secondary" onClick={() => { setModal("folder"); setFormError(""); }}><FolderPlus size={17} /> New folder</button>
          <button className="button primary" onClick={() => { setModal("upload"); setFormError(""); }}><Upload size={17} /> Upload</button>
        </>}
      />

      <section className="stats-grid" aria-label="Workspace summary">
        <StatCard label="Files" value={stats.files} detail="Across your workspace" href="/app/drive" icon={<FileStack size={19} />} tone="blue" />
        <StatCard label="Shared with me" value={stats.shared} detail="Active shares" href="/app/shared-with-me" icon={<Share2 size={19} />} tone="green" />
        <StatCard label="Starred" value={stats.starred} detail="Quick access" href="/app/starred" icon={<Star size={19} />} tone="yellow" />
        <StatCard label="Groups" value={stats.groups} detail="Spaces you belong to" href="/app/groups" icon={<Users size={19} />} tone="teal" />
        <StatCard label="Recycle Bin" value={stats.trash} detail="Items available to restore" href="/app/trash" icon={<Trash2 size={19} />} tone="orange" />
        <StatCard label="Storage used" value={`${stats.storagePercent}%`} detail={`${stats.storageUsedGb} of ${stats.storageQuotaGb} GB`} href="/app/settings/preferences" icon={<HardDrive size={19} />} tone="red" />
      </section>

      <section className="dashboard-insight-grid">
        <article className="panel-card storage-insight">
          <div className="section-heading">
            <div><p className="eyebrow">Storage overview</p><h2>Usage trend</h2></div>
            <Link href="/app/settings/preferences">Manage storage</Link>
          </div>
          <div className="storage-insight-summary">
            <strong>{stats.storageUsedGb} <span>GB</span></strong>
            <span className="trend-note"><span>+33.2 GB</span> over the last 6 months</span>
          </div>
          <Sparkline values={storageSeries.map((point) => point.value)} label="Storage usage trend from July to December" className="dashboard-sparkline" />
          <div className="chart-labels">{storageSeries.map((point) => <span key={point.label}>{point.label}</span>)}</div>
          <div className="storage-capacity">
            <span>Storage capacity</span><strong>{stats.storageUsedGb} GB / {stats.storageQuotaGb} GB</strong>
            <div className="storage-capacity-track" role="progressbar" aria-label="Storage capacity used" aria-valuenow={stats.storagePercent} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${stats.storagePercent}%` }} /></div>
          </div>
        </article>
        <article className="panel-card file-breakdown">
          <div className="section-heading"><div><p className="eyebrow">Your library</p><h2>File types</h2></div><Link href="/app/drive">Browse files</Link></div>
          <div className="breakdown-total"><strong>{stats.files}</strong><span>active files</span></div>
          <div className="file-type-list">
            {fileTypes.map((item) => (
              <div className="file-type-row" key={item.type}>
                <span className={`file-type-symbol file-type-${item.type}`}><TypeIcon type={item.type} size={17} /></span>
                <div className="file-type-copy"><div><strong>{item.label}</strong><span>{item.count}</span></div><span className="file-type-track"><span className={`file-type-fill file-type-fill-${item.type}`} style={{ width: `${item.percent}%` }} /></span></div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="dashboard-lower-grid">
        <article className="panel-card recent-insight">
          <div className="section-heading"><div><p className="eyebrow">Recently updated</p><h2>Pick up where you left off</h2></div><Link href="/app/recent">View all</Link></div>
          <div className="recent-resource-grid">
            {resources.map((resource) => (
              <Link href={`/app/files/${resource.id}`} className="recent-resource-card" key={resource.id}>
                <ResourcePreview type={resource.type} theme={resource.coverTheme} name={resource.name} compact />
                <span className="recent-resource-info"><strong>{resource.name}</strong><span>{resource.owner} · {resource.modified}</span><StatusBadge variant={getSharingVariant(resource.sharing)}>{resource.sharing}</StatusBadge></span>
              </Link>
            ))}
          </div>
        </article>
        <ActivityPanel events={events} />
      </section>

      {feedback && <div style={{ position: "fixed", bottom: "24px", right: "24px", padding: "12px 18px", borderRadius: "8px", background: "#dcfce7", color: "#166534", fontSize: "13px", zIndex: 100 }}>{feedback}</div>}

      {modal === "folder" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create new folder</h2>
              <button onClick={() => setModal(null)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "20px" }}>×</button>
            </div>
            <div className="modal-body">
              <div className="field">
                <span>Folder name</span>
                <input
                  type="text"
                  placeholder="e.g. Project Q3"
                  value={folderName}
                  onChange={(e) => { setFolderName(e.target.value); if (formError) setFormError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleCreateFolder()}
                />
                {formError && <small style={{ color: "var(--danger)" }}>{formError}</small>}
              </div>
            </div>
            <div className="modal-footer">
              <button className="button secondary" onClick={() => setModal(null)}>Cancel</button>
              <button className="button primary" onClick={handleCreateFolder}>Create folder</button>
            </div>
          </div>
        </div>
      )}

      {modal === "upload" && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <div className="modal" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Upload files</h2>
              <button onClick={() => setModal(null)} style={{ background: "transparent", border: "none", cursor: "pointer", fontSize: "20px" }}>×</button>
            </div>
            <div className="modal-body">
              <div className="field">
                <span>Select files</span>
                <input
                  type="file"
                  multiple
                  onChange={(e) => { setUploadFiles(e.target.files); if (formError) setFormError(""); }}
                />
                {uploadFiles && uploadFiles.length > 0 && <small>{uploadFiles.length} file(s) selected</small>}
                {formError && <small style={{ color: "var(--danger)" }}>{formError}</small>}
              </div>
            </div>
            <div className="modal-footer">
              <button className="button secondary" onClick={() => setModal(null)}>Cancel</button>
              <button className="button primary" onClick={handleUpload}>Upload</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function getSharingVariant(sharing: Resource["sharing"]): "private" | "shared" | "public" {
  if (sharing === "Public") return "public";
  if (sharing === "Shared") return "shared";
  return "private";
}

function getActivityIcon(type: ActivityType) {
  if (type === "upload") return <Upload size={16} />;
  if (type === "share") return <Share2 size={16} />;
  if (type === "restore") return <RotateCcw size={16} />;
  if (type === "security") return <ShieldCheck size={16} />;
  if (type === "publish") return <CheckCircle2 size={16} />;
  if (type === "group") return <Users size={16} />;
  return <FolderPlus size={16} />;
}

function ActivityPanel({ events, compact = false }: { events: ActivityEvent[]; compact?: boolean }) {
  return (
    <article className={`panel-card activity-panel ${compact ? "compact" : ""}`}>
      <div className="section-heading"><div><p className="eyebrow">Workspace pulse</p><h2>Recent activity</h2></div><Link href="/app/activity">View all</Link></div>
      <div className="activity-feed">
        {events.map((event) => (
          <div className="activity-feed-item" key={event.id}>
            <span className={`activity-feed-icon activity-feed-${event.type}`}>{getActivityIcon(event.type)}</span>
            <div><strong>{event.actor} {event.action.toLowerCase()} {event.resource}</strong><span>{event.details} · {event.time}</span></div>
          </div>
        ))}
      </div>
    </article>
  );
}

function FileDetail({ resourceId }: { resourceId: string }) {
  const [version, setVersion] = useState(0);
  const [feedback, setFeedback] = useState("");
  const resource = mockService.getResource(resourceId);
  if (!resource) return <EmptyState title="Resource unavailable" text="This resource may be inaccessible or no longer exist." />;
  const related = mockService.getRecentResources(4).filter((item) => item.id !== resource.id).slice(0, 3);

  const refreshResource = () => setVersion((value) => value + 1);
  const preview = resource.type === "image" ? (
    <div className="file-image-preview"><ResourcePreview type="image" theme={resource.coverTheme} name={resource.name} /><span>Image preview · sample artwork only</span></div>
  ) : resource.type === "pdf" ? (
    <div className="document-sheet"><span className="document-sheet-brand">VaultSpace · Preview</span><FileText size={28} /><h3>{resource.name}</h3><p>This is a sample preview surface. File content is not loaded by this frontend.</p><span className="document-line" /><span className="document-line short" /><span className="document-line" /></div>
  ) : (
    <div className="unsupported-preview"><ResourcePreview type={resource.type} theme={resource.coverTheme} name={resource.name} /><strong>{resource.type === "folder" ? "Folder details" : `${resource.type} preview`}</strong><span>Preview content is not available in this frontend prototype.</span></div>
  );

  return (
    <>
      <div className="breadcrumb"><Link href={resource.groupId ? `/app/groups/${resource.groupId}` : "/app/drive"}>{resource.groupId ? mockService.getGroup(resource.groupId)?.name ?? "Group Space" : "My Drive"}</Link><span>/</span>{resource.name}</div>
      <div className="file-detail-layout">
        <section className="preview-area file-preview-area">
          <div className="preview-toolbar"><div><strong>{resource.name}</strong><span>{resource.size} · Modified {resource.modified}</span></div><StatusBadge variant={getSharingVariant(resource.sharing)}>{resource.sharing}</StatusBadge></div>
          <div className={`preview-content preview-content-${resource.type}`}>{preview}</div>
        </section>
        <aside className="file-details-card">
          <p className="eyebrow">Resource details</p><h2>Details</h2>
          <dl>
            <div><dt>Owner</dt><dd>{resource.owner}</dd></div><div><dt>Type</dt><dd>{resource.type}</dd></div><div><dt>Size</dt><dd>{resource.size}</dd></div><div><dt>Modified</dt><dd>{resource.modified}</dd></div>
            <div><dt>Sharing</dt><dd><StatusBadge variant={getSharingVariant(resource.sharing)}>{resource.sharing}</StatusBadge></dd></div>
            <div><dt>Protection</dt><dd><StatusBadge variant={resource.protected ? "protected" : "neutral"}>{resource.protected ? "Protected" : "Standard"}</StatusBadge></dd></div>
            <div><dt>Download</dt><dd><StatusBadge variant={resource.downloadRestricted ? "warning" : "success"}>{resource.downloadRestricted ? "Restricted" : "Allowed"}</StatusBadge></dd></div>
          </dl>
          <button className="button primary full" disabled={resource.downloadRestricted} onClick={() => setFeedback("Download is simulated and is not available in this frontend prototype.")}><Upload size={16} /> Download</button>
          <button className="button secondary full" onClick={() => { mockService.toggleProtection(resource.id); setFeedback("Protection setting updated. Download policy remains independent."); refreshResource(); }}>{resource.protected ? "Remove protection" : "Protect resource"}</button>
          <button className="button secondary full" onClick={() => { mockService.toggleDownloadRestriction(resource.id); setFeedback("Download restriction updated."); refreshResource(); }}>{resource.downloadRestricted ? "Allow download" : "Restrict download"}</button>
          {feedback && <p className="inline-feedback" role="status">{feedback}</p>}
        </aside>
      </div>
      {related.length > 0 && <section className="related-resources panel-card"><div className="section-heading"><div><p className="eyebrow">Keep exploring</p><h2>Related resources</h2></div><Link href="/app/recent">All recent</Link></div><div className="related-resource-grid">{related.map((item) => <Link href={`/app/files/${item.id}`} key={item.id}><ResourcePreview type={item.type} theme={item.coverTheme} name={item.name} compact /><span><strong>{item.name}</strong><small>{item.size} · {item.modified}</small></span></Link>)}</div></section>}
      <span className="sr-only" aria-live="polite">{version > 0 ? "Resource metadata updated." : ""}</span>
    </>
  );
}

function SharesPage({ mode }: { mode: "received" | "created" }) {
  const [version, setVersion] = useState(0);
  const [roleFilter, setRoleFilter] = useState<"All" | "Viewer" | "Editor">("All");
  const [expiringOnly, setExpiringOnly] = useState(false);
  const [pendingRevoke, setPendingRevoke] = useState<Share | null>(null);
  const [feedback, setFeedback] = useState("");
  const allShares = mode === "received" ? mockService.getShares() : mockService.getCreatedShares();
  const expiringShares = allShares.filter(isExpiringSoon);
  const visibleShares = allShares.filter((share) => (
    (roleFilter === "All" || share.role === roleFilter) && (!expiringOnly || isExpiringSoon(share))
  ));
  const title = mode === "received" ? "Shared with me" : "Shared by me";

  const confirmRevoke = () => {
    if (!pendingRevoke) return;
    mockService.revokeCreatedShare(pendingRevoke.id);
    setFeedback(`Access to ${pendingRevoke.name} was revoked.`);
    setPendingRevoke(null);
    setVersion((value) => value + 1);
  };

  return (
    <>
      <PageHeader eyebrow="Collaboration" title={title} description={mode === "received" ? "Resources shared directly with your account." : "Review and manage shares you created."} />
      <div className="share-summary-grid">
        <div className="share-summary-card"><span className="summary-icon blue"><Share2 size={18} /></span><div><strong>{allShares.length}</strong><span>Active shares</span></div></div>
        <div className="share-summary-card"><span className="summary-icon orange"><Clock3 size={18} /></span><div><strong>{expiringShares.length}</strong><span>Expiring soon</span></div></div>
        <div className="share-summary-card"><span className="summary-icon green"><ShieldCheck size={18} /></span><div><strong>{allShares.filter((share) => share.role === "Editor").length}</strong><span>Editor access</span></div></div>
      </div>
      <div className="share-filter-bar">
        <label className="field compact-field"><span>Permission</span><select aria-label="Filter by permission" value={roleFilter} onChange={(event) => setRoleFilter(event.target.value === "Viewer" || event.target.value === "Editor" ? event.target.value : "All")}><option>All</option><option>Viewer</option><option>Editor</option></select></label>
        <label className="filter-checkbox"><input type="checkbox" checked={expiringOnly} onChange={(event) => setExpiringOnly(event.target.checked)} /> Expiring soon</label>
        <span className="filter-result-count">{visibleShares.length} {visibleShares.length === 1 ? "share" : "shares"}</span>
      </div>
      {feedback && <p className="inline-feedback" role="status">{feedback}</p>}
      {visibleShares.length === 0 ? (
        <EmptyState title={allShares.length === 0 ? "No active shares" : "No matching shares"} text={allShares.length === 0 ? "When someone shares a resource with you, it will appear here." : "Change the filters to see other shares."} action={allShares.length === 0 && mode === "created" ? <Link className="button secondary" href="/app/drive">Browse My Drive</Link> : undefined} />
      ) : (
        <div className="share-card-list">
          {visibleShares.map((share) => (
            <article className="share-card-row" key={share.id}>
              <ResourcePreview type={share.type} theme={share.coverTheme} name={share.name} compact />
              <div className="share-card-name"><strong>{share.name}</strong><span>{mode === "received" ? `Shared by ${share.owner}` : `Shared with ${share.recipient ?? "a collaborator"}`}</span><small>{mode === "created" ? "Created by you" : "Direct share"}</small></div>
              <StatusBadge variant={share.role === "Editor" ? "shared" : "neutral"}>{share.role}</StatusBadge>
              <div className="share-expiry"><span>Expires</span><strong>{share.expires}</strong>{isExpiringSoon(share) && <small className="expiry-warning">Expiring soon</small>}</div>
              {mode === "created" && <button className="button ghost revoke-button" onClick={() => setPendingRevoke(share)}>Revoke</button>}
            </article>
          ))}
        </div>
      )}
      <span className="sr-only" aria-live="polite">{version ? "Share list updated." : ""}</span>
      <Modal open={pendingRevoke !== null} title="Revoke share access?" onClose={() => setPendingRevoke(null)}>
        <div className="modal-body"><p>Access to <strong>{pendingRevoke?.name}</strong> will be removed immediately in this mock workspace.</p></div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setPendingRevoke(null)}>Cancel</button><button className="button danger" onClick={confirmRevoke}>Revoke access</button></div>
      </Modal>
    </>
  );
}

function isExpiringSoon(share: Share): boolean {
  if (!share.expiresAt) return share.expires.toLowerCase().includes("tomorrow");
  const expiry = Date.parse(share.expiresAt);
  const mockToday = Date.parse("2026-12-02T00:00:00Z");
  return expiry >= mockToday && expiry <= mockToday + 7 * 24 * 60 * 60 * 1000;
}

function GroupsPage() {
  const router = useRouter();
  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const groups = mockService.getGroups();

  const createGroup = () => {
    if (!name.trim()) {
      setError("Enter a group name.");
      return;
    }
    const id = mockService.createGroup(name.trim(), description.trim());
    router.push(`/app/groups/${id}`);
  };

  return (
    <>
      <PageHeader eyebrow="Collaboration" title="Group Spaces" description={`${groups.length} spaces you can access.`} actions={<button className="button primary" onClick={() => { setName(""); setDescription(""); setError(""); setCreateOpen(true); }}><Plus size={17} /> Create group</button>} />
      <div className="group-summary-strip"><span><Users size={18} /> {groups.reduce((total, group) => total + group.members, 0)} members across your spaces</span><span><Folder size={18} /> {groups.reduce((total, group) => total + group.resourceCount, 0)} group resources</span></div>
      {groups.length === 0 ? <EmptyState title="No group spaces yet" text="Create a group to organize shared work." action={<button className="button primary" onClick={() => setCreateOpen(true)}>Create group</button>} /> : (
        <div className="group-grid">
          {groups.map((group) => (
            <Link className="group-card group-card-rich" href={`/app/groups/${group.id}`} key={group.id} style={{ borderTopColor: group.accent }}>
              <div className="group-card-cover" style={{ background: `linear-gradient(135deg, ${group.accent}55, #f8fbff)` }}><span className="group-avatar" style={{ background: group.accent }}>{group.name.slice(0, 1)}</span><StatusBadge variant="neutral">{group.role}</StatusBadge></div>
              <div className="group-card-content"><h2>{group.name}</h2><p>{group.description}</p><div className="group-card-metrics"><span><Users size={14} />{group.members} members</span><span><Folder size={14} />{group.resourceCount} resources</span></div><small>Last activity · {group.lastActivity}</small></div>
            </Link>
          ))}
        </div>
      )}
      <Modal open={createOpen} title="Create group space" onClose={() => setCreateOpen(false)}>
        <div className="modal-body"><label className="field"><span>Group name</span><input value={name} onChange={(event) => { setName(event.target.value); setError(""); }} placeholder="e.g. Product Team" /></label><label className="field"><span>Description <small>(optional)</small></span><textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What will this group work on?" /></label>{error && <p className="field-error" role="alert">{error}</p>}</div>
        <div className="modal-footer"><button className="button ghost" onClick={() => setCreateOpen(false)}>Cancel</button><button className="button primary" onClick={createGroup}>Create group</button></div>
      </Modal>
    </>
  );
}

function GroupDetail({ groupId }: { groupId: string }) {
  const [tab, setTab] = useState<"files" | "members" | "activity">("files");
  const group = mockService.getGroup(groupId);
  if (!group) return <EmptyState title="Group unavailable" text="You do not have access to this group or it no longer exists." />;
  const members = mockService.getGroupMembers(groupId);
  const files = mockService.getGroupResources(groupId);
  const events = mockService.getActivityEvents(groupId);

  return (
    <>
      <PageHeader eyebrow="Group Space" title={group.name} description={group.description} actions={<Link className="button secondary" href={`/app/groups/${group.id}/settings`}><Users size={16} /> Group settings</Link>} />
      <div className="group-detail-summary"><span><Users size={16} />{group.members} members</span><span><Folder size={16} />{files.length} resources</span><span><Clock3 size={16} />Active {group.lastActivity}</span><StatusBadge variant="neutral">{group.role}</StatusBadge></div>
      <div className="tabs group-tabs" role="tablist" aria-label="Group sections">
        <button id="group-files-tab" className={tab === "files" ? "active" : ""} role="tab" aria-selected={tab === "files"} aria-controls="group-tab-panel" onClick={() => setTab("files")}>Files <span>{files.length}</span></button>
        <button id="group-members-tab" className={tab === "members" ? "active" : ""} role="tab" aria-selected={tab === "members"} aria-controls="group-tab-panel" onClick={() => setTab("members")}>Members <span>{members.length}</span></button>
        <button id="group-activity-tab" className={tab === "activity" ? "active" : ""} role="tab" aria-selected={tab === "activity"} aria-controls="group-tab-panel" onClick={() => setTab("activity")}>Activity</button>
        <Link className="group-settings-tab" href={`/app/groups/${group.id}/settings`}>Settings</Link>
      </div>
      <section id="group-tab-panel" className="group-tab-panel" role="tabpanel" aria-labelledby={`group-${tab}-tab`}>
        {tab === "files" && (files.length === 0 ? <EmptyState title="No group resources yet" text="Shared group files will appear here." /> : <div className="group-files-grid">{files.map((resource) => <Link className="group-file-card" href={`/app/files/${resource.id}`} key={resource.id}><ResourcePreview type={resource.type} theme={resource.coverTheme} name={resource.name} /><strong>{resource.name}</strong><span>{resource.size} · {resource.modified}</span><StatusBadge variant={getSharingVariant(resource.sharing)}>{resource.sharing}</StatusBadge></Link>)}</div>)}
        {tab === "members" && <MembersTable members={members} total={group.members} />}
        {tab === "activity" && (events.length ? <ActivityPanel events={events} compact /> : <EmptyState title="No group activity yet" text="Updates from this group will appear here." />)}
      </section>
    </>
  );
}

function MembersTable({ members, total }: { members: ReturnType<typeof mockService.getGroupMembers>; total: number }) {
  return (
    <div className="members-panel">
      <div className="section-heading"><div><p className="eyebrow">People in this space</p><h2>Members <span className="muted-count">{total}</span></h2></div></div>
      <div className="members-table">
        {members.map((member) => <div className="member-row" key={member.id}><span className="member-avatar">{member.name.split(" ").map((word) => word[0]).join("")}</span><strong>{member.name}</strong><StatusBadge variant={member.status === "Active" ? "success" : "warning"}>{member.status}</StatusBadge><span className="member-role">{member.role}</span><span>{member.lastActive}</span></div>)}
      </div>
      {members.length < total && <p className="muted-note">Showing {members.length} sample members from this mock group.</p>}
    </div>
  );
}

function GroupSettings({ groupId }: { groupId: string }) {
  const [version, setVersion] = useState(0);
  const [feedback, setFeedback] = useState("");
  const group = mockService.getGroup(groupId);
  const [name, setName] = useState(group?.name ?? "");
  const [description, setDescription] = useState(group?.description ?? "");
  if (!group) return <EmptyState title="Group unavailable" text="This group may have been removed or is no longer accessible." />;

  return (
    <>
      <PageHeader eyebrow="Group Space" title="Group Settings" description={`Manage general details for ${group.name}.`} actions={<Link className="button secondary" href={`/app/groups/${groupId}`}>Back to group</Link>} />
      <div className="group-settings-layout">
        <div className="settings-content">
          <section className="settings-card settings-section-card"><div className="settings-section-heading"><div><p className="eyebrow">General</p><h2>Group details</h2></div><span className="settings-section-icon"><Users size={18} /></span></div><label className="field"><span>Group name</span><input value={name} onChange={(event) => setName(event.target.value)} /></label><label className="field"><span>Description</span><textarea value={description} onChange={(event) => setDescription(event.target.value)} /></label><button className="button primary" disabled={!name.trim()} onClick={() => { mockService.updateGroup(groupId, name.trim(), description.trim()); setFeedback("Group details saved."); setVersion((value) => value + 1); }}>Save changes</button>{feedback && <p role="status" className="inline-feedback">{feedback}</p>}</section>
          <section className="settings-card settings-section-card"><div className="settings-section-heading"><div><p className="eyebrow">Membership</p><h2>Access overview</h2></div><span className="settings-section-icon green"><ShieldCheck size={18} /></span></div><p>You have the <strong>{group.role}</strong> role in this group. Membership and role changes are not configured in this mock frontend.</p><Link className="button secondary" href={`/app/groups/${groupId}`}>Review members</Link></section>
          <section className="settings-card danger-zone"><div className="settings-section-heading"><div><p className="eyebrow">Danger zone</p><h2>Group deletion</h2></div><span className="settings-section-icon red"><TriangleAlert size={18} /></span></div><p>Group deletion is unavailable until ownership transfer and data-retention policies are approved.</p><span className="disabled-action-note">Deletion is not enabled</span></section>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">{version ? "Group settings saved." : ""}</span>
    </>
  );
}

function ActivityPage() {
  const [filter, setFilter] = useState<"All" | ActivityType>("All");
  const events = mockService.getActivityEvents();
  const visibleEvents = events.filter((event) => filter === "All" || event.type === filter);
  const filters: Array<{ value: "All" | ActivityType; label: string }> = [
    { value: "All", label: "All activity" },
    { value: "upload", label: "Uploads" },
    { value: "share", label: "Sharing" },
    { value: "group", label: "Groups" },
    { value: "security", label: "Security" },
  ];

  return (
    <>
      <PageHeader eyebrow="Workspace history" title="Activity" description={`${events.length} recent events across resources and groups.`} />
      <div className="activity-overview-strip"><span><Activity size={17} /> Recent actions</span><span><ShieldCheck size={17} /> Private activity stays within authorized scopes</span></div>
      <div className="activity-filter-tabs" role="group" aria-label="Filter activity">
        {filters.map((item) => <button className={filter === item.value ? "active" : ""} key={item.value} onClick={() => setFilter(item.value)}>{item.label}</button>)}
      </div>
      {visibleEvents.length ? <ActivityPanel events={visibleEvents} compact /> : <EmptyState title="No matching activity" text="Choose another activity filter to see more events." />}
    </>
  );
}

function NotificationsPage() {
  const { refreshNotifications } = useAppShell();
  const [version, setVersion] = useState(0);
  const items = mockService.getNotifications();
  const unread = items.filter((item) => !item.read).length;

  const markRead = (id: string) => {
    mockService.markNotificationRead(id);
    refreshNotifications();
    setVersion((value) => value + 1);
  };
  const markAllRead = () => {
    mockService.markAllNotificationsRead();
    refreshNotifications();
    setVersion((value) => value + 1);
  };

  return (
    <>
      <PageHeader eyebrow="Updates" title="Notifications" description={`${unread} unread · ${items.length} total`} actions={unread > 0 ? <button className="button secondary" onClick={markAllRead}><CheckCircle2 size={16} /> Mark all read</button> : undefined} />
      {items.length === 0 ? <EmptyState title="You are all caught up" text="Important shares, invitations and security updates will appear here." /> : (
        <div className="notification-list">
          {items.map((item) => (
            <article className={`notification-card ${item.read ? "read" : "unread"}`} key={item.id}>
              <span className={`notification-indicator ${item.read ? "" : "active"}`} aria-label={item.read ? "Read" : "Unread"} />
              <span className="notification-icon"><Bell size={18} /></span>
              <Link href={item.href} className="notification-copy" onClick={() => { if (!item.read) markRead(item.id); }}><strong>{item.title}</strong><span>{item.message}</span><small>{item.time}</small></Link>
              {!item.read ? <button className="button ghost" onClick={() => markRead(item.id)}>Mark read</button> : <StatusBadge variant="neutral">Read</StatusBadge>}
            </article>
          ))}
        </div>
      )}
      <span className="sr-only" aria-live="polite">{version ? "Notification state updated." : ""}</span>
    </>
  );
}

function SettingsNavigation({ active }: { active: SettingsMode | "group" }) {
  return (
    <nav className="settings-navigation" aria-label="Settings">
      <p className="eyebrow">Account</p>
      <Link className={active === "profile" ? "active" : ""} href="/app/settings/profile"><Users size={16} />Profile</Link>
      <Link className={active === "preferences" ? "active" : ""} href="/app/settings/preferences"><HardDrive size={16} />Preferences</Link>
      <Link className={active === "security" ? "active" : ""} href="/app/settings/security"><LockKeyhole size={16} />Security</Link>
      {active === "group" && <p className="settings-context-note">Group-specific settings are managed separately.</p>}
    </nav>
  );
}

function SettingsPage({ mode }: { mode: SettingsMode }) {
  if (mode === "profile") return <ProfileSettings />;
  if (mode === "preferences") return <PreferencesSettings />;
  return <SecuritySettings />;
}

function ProfileSettings() {
  const user = mockService.getCurrentUser();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  return (
    <>
      <PageHeader eyebrow="Account" title="Profile settings" description="Manage the profile information shown in your workspace." />
      <div className="settings-layout"><SettingsNavigation active="profile" /><div className="settings-content">
        <section className="settings-card settings-section-card"><div className="settings-section-heading"><div><p className="eyebrow">Personal information</p><h2>Your profile</h2></div><span className="settings-section-icon"><Users size={18} /></span></div><div className="profile-identity"><span className="profile-avatar">{user.initials}</span><div><strong>{name || user.name}</strong><span>Workspace profile</span></div></div><label className="field"><span>Display name</span><input value={name} onChange={(event) => { setName(event.target.value); setError(""); }} /></label><label className="field"><span>Email</span><input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setError(""); }} /></label>{error && <p className="field-error" role="alert">{error}</p>}<button className="button primary" onClick={() => { if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError("Enter a display name and valid email address."); return; } mockService.updateProfile(name.trim(), email.trim()); setFeedback("Profile saved in this browser session."); }}>Save profile</button>{feedback && <p className="inline-feedback" role="status">{feedback}</p>}</section>
      </div></div>
    </>
  );
}

function PreferencesSettings() {
  const initial = mockService.getPreferences();
  const [theme, setTheme] = useState(initial.theme);
  const [defaultView, setDefaultView] = useState(initial.defaultView);
  const [language, setLanguage] = useState(initial.language);
  const [timezone, setTimezone] = useState(initial.timezone);
  const [notificationsEnabled, setNotificationsEnabled] = useState(initial.notificationsEnabled);
  const [feedback, setFeedback] = useState("");

  return (
    <>
      <PageHeader eyebrow="Account" title="Preferences" description="Personalize how VaultSpace looks and feels." />
      <div className="settings-layout"><SettingsNavigation active="preferences" /><div className="settings-content">
        <section className="settings-card settings-section-card"><div className="settings-section-heading"><div><p className="eyebrow">Display</p><h2>Workspace appearance</h2></div><span className="settings-section-icon"><HardDrive size={18} /></span></div><label className="field"><span>Theme</span><select value={theme} onChange={(event) => { const nextTheme = event.target.value === "Dark" || event.target.value === "System" ? event.target.value : "Light"; setTheme(nextTheme); mockService.updatePreferences({ theme: nextTheme }); document.documentElement.dataset.theme = nextTheme.toLowerCase(); }}><option>Light</option><option>Dark</option><option>System</option></select><small>Light is the default. Theme changes apply to the authenticated workspace.</small></label><label className="field"><span>Default file view</span><select value={defaultView} onChange={(event) => setDefaultView(event.target.value === "Grid" ? "Grid" : "List")}><option>List</option><option>Grid</option></select></label><div className="form-grid"><label className="field"><span>Language</span><select value={language} onChange={(event) => setLanguage(event.target.value)}><option>English</option><option>Vietnamese</option></select></label><label className="field"><span>Timezone</span><select value={timezone} onChange={(event) => setTimezone(event.target.value)}><option value="America/Vancouver">America/Vancouver</option><option value="UTC">UTC</option><option value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh</option></select></label></div><label className="setting-toggle"><span><strong>In-app notifications</strong><small>Receive share, invitation and security updates.</small></span><input type="checkbox" checked={notificationsEnabled} onChange={(event) => setNotificationsEnabled(event.target.checked)} /></label><button className="button primary" onClick={() => { mockService.updatePreferences({ theme, defaultView, language, timezone, notificationsEnabled }); document.documentElement.dataset.theme = theme.toLowerCase(); setFeedback("Preferences saved for this browser session."); }}>Save preferences</button>{feedback && <p className="inline-feedback" role="status">{feedback}</p>}</section>
      </div></div>
    </>
  );
}

function SecuritySettings() {
  const [passwordUpdated, setPasswordUpdated] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [sessionsVersion, setSessionsVersion] = useState(0);
  const sessions = mockService.getSessions();
  const loginHistory = mockService.getLoginHistory();

  return (
    <>
      <PageHeader eyebrow="Account" title="Security" description="Review account security, active sessions and recent sign-ins." />
      <div className="settings-layout"><SettingsNavigation active="security" /><div className="settings-content">
        <section className="settings-card settings-section-card"><div className="settings-section-heading"><div><p className="eyebrow">Authentication</p><h2>Password</h2></div><span className="settings-section-icon green"><LockKeyhole size={18} /></span></div><label className="field"><span>Current password</span><input type="password" autoComplete="current-password" /></label><label className="field"><span>New password</span><input type="password" autoComplete="new-password" /></label>{passwordError && <p className="field-error" role="alert">{passwordError}</p>}<button className="button primary" onClick={(event) => { const fields = event.currentTarget.closest("section")?.querySelectorAll("input"); if (!fields?.[0].value || fields[1].value.length < 8) { setPasswordError("Enter your current password and a new password with at least 8 characters."); setPasswordUpdated(false); return; } setPasswordError(""); setPasswordUpdated(true); }}>Simulate password update</button>{passwordUpdated && <p className="inline-feedback" role="status">Password change is simulated; authentication is not connected.</p>}</section>
        <section className="settings-card settings-section-card"><div className="settings-section-heading"><div><p className="eyebrow">Devices</p><h2>Active sessions</h2></div><StatusBadge variant="neutral">{sessions.length} sessions</StatusBadge></div><div className="session-list">{sessions.map((session) => <div className="session-card" key={session.id}><span className={`session-device-icon ${session.current ? "current" : ""}`}><HardDrive size={18} /></span><div><strong>{session.device} · {session.browser}</strong><span>{session.location} · Active {session.lastActive}</span></div>{session.current ? <StatusBadge variant="success">Current</StatusBadge> : <button className="button ghost" onClick={() => { mockService.revokeSession(session.id); setSessionsVersion((value) => value + 1); }}>Revoke</button>}</div>)}</div></section>
        <section className="settings-card settings-section-card"><div className="settings-section-heading"><div><p className="eyebrow">Account history</p><h2>Recent sign-ins</h2></div><span className="settings-section-icon orange"><Clock3 size={18} /></span></div><div className="login-history-table">{loginHistory.map((record) => <div className="login-history-row" key={record.id}><span>{record.device}</span><span>{record.location}</span><span>{record.time}</span><StatusBadge variant={record.result === "Success" ? "success" : "danger"}>{record.result}</StatusBadge></div>)}</div></section>
      </div></div>
      <span className="sr-only" aria-live="polite">{sessionsVersion ? "Session list updated." : ""}</span>
    </>
  );
}
