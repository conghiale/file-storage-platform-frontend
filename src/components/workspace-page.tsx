"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, CheckCircle2, Clock3, FolderPlus, Upload, Users } from "lucide-react";
import { mockService } from "@/lib/mock-service";
import { ResourceManager } from "./resource-manager";
import { EmptyState } from "./ui";

export function WorkspacePage({ segments }: { segments: string[] }) {
  const path = segments.join("/");

  if (!path || path === "") return <Dashboard />;
  if (path.startsWith("drive")) return <ResourceManager scope="drive" />;
  if (path === "recent") return <ResourceManager scope="recent" />;
  if (path === "starred") return <ResourceManager scope="starred" />;
  if (path === "trash") return <ResourceManager scope="trash" />;
  if (path === "search") return <ResourceManager scope="search" />;
  if (path.startsWith("files/")) {
    const id = segments[1];
    const resource = mockService.getResource(id);
    if (!resource) return <EmptyState title="Resource unavailable" text="This resource may be inaccessible or no longer exist." />;
    return <FileDetail resourceId={id} />;
  }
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
  const resources = mockService.getResources().filter((item) => !item.trashed).slice(0, 5);
  return (
    <>
      <div className="page-heading"><div><p className="eyebrow">Overview</p><h1>Good morning, Alex</h1><p>Here is what is happening in your workspace.</p></div><div className="heading-actions"><Link className="button secondary" href="/app/drive"><FolderPlus size={17} /> New folder</Link><Link className="button primary" href="/app/drive"><Upload size={17} /> Upload</Link></div></div>
      <section className="storage-card">
        <div className="storage-ring"><span>42%</span></div>
        <div><p className="eyebrow">Storage</p><h2>84.2 GB of 200 GB used</h2><div className="storage-bar"><span /></div></div>
      </section>
      <section className="dashboard-section">
        <div className="section-heading"><h2>Recent files</h2><Link href="/app/recent">View all</Link></div>
        <div className="recent-grid">{resources.map((resource) => <Link href={`/app/files/${resource.id}`} className="recent-card" key={resource.id}><TypeIcon resourceType={resource.type} /><div><strong>{resource.name}</strong><span>{resource.modified}</span></div></Link>)}</div>
      </section>
      <section className="dashboard-section">
        <div className="section-heading"><h2>Recent activity</h2><Link href="/app/activity">View all</Link></div>
        <div className="activity-list">
          {["Alex uploaded Quarterly Report.pdf", "Jamie shared Project Plan.docx", "Morgan published Brand Guidelines.pdf"].map((text, index) => <div className="activity-row" key={text}><span className="activity-icon"><CheckCircle2 size={17} /></span><div><strong>{text}</strong><span>{index === 0 ? "12 minutes ago" : `${index + 1} hours ago`}</span></div></div>)}
        </div>
      </section>
    </>
  );
}

function TypeIcon({ resourceType }: { resourceType: string }) {
  return <span className="mini-icon"><TypeIconInner type={resourceType} /></span>;
}

function TypeIconInner({ type }: { type: string }) {
  if (type === "folder") return <FolderPlus size={20} />;
  if (type === "pdf") return <span className="pdf-dot">PDF</span>;
  if (type === "image") return <span className="image-dot">IMG</span>;
  return <span className="doc-dot">DOC</span>;
}

function FileDetail({ resourceId }: { resourceId: string }) {
  const [downloadRestricted, setDownloadRestricted] = useState(false);
  const resource = mockService.getResource(resourceId);
  if (!resource) return null;
  return (
    <>
      <div className="breadcrumb">My Drive <span>/</span> {resource.name}</div>
      <div className="file-detail-layout">
        <section className="preview-area">
          <div className="preview-toolbar"><strong>{resource.name}</strong><span>{resource.size}</span></div>
          <div className="preview-content">{resource.type === "image" ? <div className="image-preview"><Users size={64} /></div> : resource.type === "pdf" ? <div className="document-preview"><h3>{resource.name}</h3><p>VaultSpace approved PDF preview</p><div /><div /><div /></div> : <EmptyState title="Preview unavailable" text="This sample file type does not have a preview implementation." />}</div>
        </section>
        <aside className="file-details-card">
          <h2>Details</h2>
          <dl><div><dt>Owner</dt><dd>{resource.owner}</dd></div><div><dt>Type</dt><dd>{resource.type}</dd></div><div><dt>Size</dt><dd>{resource.size}</dd></div><div><dt>Modified</dt><dd>{resource.modified}</dd></div><div><dt>Sharing</dt><dd>{resource.sharing}</dd></div><div><dt>Download</dt><dd>{downloadRestricted ? "Restricted" : "Allowed"}</dd></div></dl>
          <button className="button primary full" disabled={downloadRestricted} onClick={() => alert("Mock download started")}>Download</button>
          <button className="button secondary full" onClick={() => setDownloadRestricted((value) => !value)}>{downloadRestricted ? "Allow download" : "Restrict download"}</button>
        </aside>
      </div>
    </>
  );
}

function SharesPage({ mode }: { mode: "received" | "created" }) {
  const [revoked, setRevoked] = useState<string[]>([]);
  const shares = mode === "received" ? mockService.getShares() : mockService.getCreatedShares();
  return (
    <>
      <div className="page-heading"><div><h1>{mode === "received" ? "Shared with me" : "Shared by me"}</h1><p>{mode === "received" ? "Resources shared directly with you" : "Shares and links you manage"}</p></div></div>
      {shares.length === 0 ? <EmptyState title="No shares" text="There are no active shares in this view." /> : <div className="card-table">{shares.filter((share) => !revoked.includes(share.id)).map((share) => <article className="share-row" key={share.id}><div className="share-icon"><TypeIconInner type={share.type} /></div><div className="share-name"><strong>{share.name}</strong><span>{mode === "received" ? `Shared by ${share.owner}` : `Shared by you`}</span></div><span className="permission-badge">{share.role}</span><span>{share.expires}</span>{mode === "created" && <button className="button ghost" onClick={() => { mockService.revokeCreatedShare(share.id); setRevoked((items) => [...items, share.id]); }}>Revoke</button>}</article>)}</div>}
    </>
  );
}

function GroupsPage() {
  return (
    <>
      <div className="page-heading"><div><h1>Group Spaces</h1><p>Collaborative resources for your teams</p></div><button className="button primary" onClick={() => alert("Mock group creation is ready for confirmation")}>Create group</button></div>
      <div className="group-grid">{mockService.getGroups().map((group) => <Link className="group-card" href={`/app/groups/${group.id}`} key={group.id}><div className="group-avatar" style={{ background: group.accent }}>{group.name.slice(0, 1)}</div><div><h2>{group.name}</h2><p>{group.description}</p></div><span className="permission-badge">{group.role}</span><span>{group.members} members</span></Link>)}</div>
    </>
  );
}

function GroupDetail({ groupId }: { groupId: string }) {
  const group = mockService.getGroups().find((item) => item.id === groupId);
  if (!group) return <EmptyState title="Group unavailable" text="You do not have access to this group or it no longer exists." />;
  return (
    <>
      <div className="page-heading"><div><h1>{group.name}</h1><p>{group.description}</p></div><Link className="button secondary" href={`/app/groups/${group.id}/settings`}>Settings</Link></div>
      <div className="tabs" role="tablist"><button className="active" role="tab">Files</button><button role="tab">Members</button><button role="tab">Activity</button><button role="tab">Settings</button></div>
      <ResourceManager scope="drive" />
    </>
  );
}

function GroupSettings({ groupId }: { groupId: string }) {
  const group = mockService.getGroups().find((item) => item.id === groupId);
  return <><div className="page-heading"><div><h1>Group Settings</h1><p>{group?.name ?? "Authorized group"}</p></div></div><section className="settings-card"><label className="field"><span>Group name</span><input defaultValue={group?.name} /></label><label className="field"><span>Description</span><textarea defaultValue={group?.description} /></label><button className="button primary" onClick={() => alert("Mock settings saved")}>Save changes</button></section></>;
}

function ActivityPage() {
  const items = [
    ["Uploaded", "Quarterly Report.pdf", "12 minutes ago"],
    ["Shared", "Project Plan.docx with Jamie Chen", "1 hour ago"],
    ["Created", "New folder: Contracts", "Yesterday"],
    ["Restored", "Client Brief.pdf", "Nov 28"],
  ];
  return <><div className="page-heading"><div><h1>Activity</h1><p>Authorized file and security events</p></div></div><div className="activity-list">{items.map(([action, detail, time]) => <div className="activity-row" key={detail}><span className="activity-icon"><Clock3 size={17} /></span><div><strong>{action}: {detail}</strong><span>{time}</span></div></div>)}</div></>;
}

function NotificationsPage() {
  const [read, setRead] = useState<string[]>([]);
  const items = [
    { id: "n1", title: "Jamie shared Project Plan.docx", time: "12 minutes ago" },
    { id: "n2", title: "Your invitation to Marketing Team is ready", time: "2 hours ago" },
  ];
  return <><div className="page-heading"><div><h1>Notifications</h1><p>{items.length - read.length} unread</p></div><button className="button secondary" onClick={() => setRead(items.map((item) => item.id))}>Mark all read</button></div><div className="activity-list">{items.map((item) => <div className={`notification-row ${read.includes(item.id) ? "read" : ""}`} key={item.id}><Bell size={18} /><div><strong>{item.title}</strong><span>{item.time}</span></div><button className="button ghost" onClick={() => setRead((values) => [...values, item.id])}>Mark read</button></div>)}</div></>;
}

function SettingsPage({ mode }: { mode: "profile" | "preferences" | "security" }) {
  if (mode === "security") return <><div className="page-heading"><div><h1>Security</h1><p>Password, active sessions and login history</p></div></div><section className="settings-card"><h2>Password</h2><div className="form-grid"><label className="field"><span>Current password</span><input type="password" /></label><label className="field"><span>New password</span><input type="password" /></label></div><button className="button primary" onClick={() => alert("Mock password updated")}>Update password</button></section><section className="settings-card"><h2>Active sessions</h2><div className="session-row"><div><strong>Chrome on Windows</strong><span>Current session · 127.0.0.1</span></div><button className="button ghost" disabled>Current</button></div></section></>;
  if (mode === "preferences") return <><div className="page-heading"><div><h1>Preferences</h1><p>Personalize your workspace</p></div></div><section className="settings-card"><label className="field"><span>Theme</span><select defaultValue="Light"><option>Light</option><option>Dark</option><option>System</option></select></label><label className="field"><span>Default view</span><select defaultValue="List"><option>List</option><option>Grid</option></select></label><button className="button primary" onClick={() => alert("Mock preferences saved")}>Save preferences</button></section></>;
  return <><div className="page-heading"><div><h1>Profile settings</h1><p>Manage your VaultSpace profile</p></div></div><section className="settings-card"><div className="profile-avatar">AM</div><div className="form-grid"><label className="field"><span>Display name</span><input defaultValue="Alex Morgan" /></label><label className="field"><span>Email</span><input defaultValue="alex@example.com" /></label></div><button className="button primary" onClick={() => alert("Mock profile saved")}>Save profile</button></section></>;
}
