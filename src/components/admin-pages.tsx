"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Globe2,
  HardDrive,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { mockService } from "@/lib/mock-service";
import type { PlatformSettings } from "@/lib/types";
import { useAppShell } from "./app-shell";
import { EmptyState, PageHeader, Sparkline, StatCard, StatusBadge } from "./ui";

export function AdminPages({ segments }: { segments: string[] }) {
  const { role } = useAppShell();
  if (role !== "system_admin") {
    return <EmptyState title="System Admin access required" text="Switch to the System Admin role from the user menu to review platform administration pages." action={<Link className="button secondary" href="/app">Return to workspace</Link>} />;
  }

  const page = segments.join("/");
  if (!page) return <AdminDashboard />;
  if (page === "users") return <AdminUsersPage />;
  if (page === "settings") return <AdminSettingsPage />;
  if (page === "audit-logs") return <AuditLogsPage />;
  return <EmptyState title="Admin page unavailable" text="This administration route is not part of the current review scope." />;
}

function AdminDashboard() {
  const metrics = mockService.getAdminMetrics();
  const users = mockService.getAdminUsers();
  const audit = mockService.getAuditEvents();
  const storageSeries = mockService.getAdminStorageSeries();
  const attentionUsers = users.filter((user) => user.status === "Unverified" || user.status === "Suspended");

  return (
    <>
      <PageHeader eyebrow="System Administration" title="Platform overview" description="Operational summaries and recent administrative activity. Private file contents are not available in this console." actions={<Link className="button secondary" href="/admin/audit-logs"><ShieldCheck size={16} /> Review audit logs</Link>} />
      <section className="stats-grid admin-stats-grid" aria-label="Platform summary">
        <StatCard label="Active users" value={metrics.activeUsers} detail={`${metrics.totalUsers} total accounts`} href="/admin/users" icon={<Users size={19} />} tone="blue" />
        <StatCard label="Platform storage" value={`${metrics.storageUsedGb} GB`} detail="Across mock accounts" href="/admin/settings" icon={<HardDrive size={19} />} tone="green" />
        <StatCard label="Public resources" value={metrics.publicResources} detail="Explicitly published" href="/admin/settings" icon={<Globe2 size={19} />} tone="teal" />
        <StatCard label="Groups" value={metrics.groups} detail="Active group spaces" href="/app/groups" icon={<Users size={19} />} tone="orange" />
        <StatCard label="Audit events" value={metrics.auditEvents} detail="Available in this review" href="/admin/audit-logs" icon={<Activity size={19} />} tone="yellow" />
        <StatCard label="Needs attention" value={metrics.unverifiedUsers + metrics.suspendedUsers} detail={`${metrics.unverifiedUsers} unverified · ${metrics.suspendedUsers} suspended`} href="/admin/users" icon={<AlertTriangle size={19} />} tone="red" />
      </section>

      <section className="admin-dashboard-grid">
        <article className="panel-card admin-storage-panel">
          <div className="section-heading"><div><p className="eyebrow">Capacity</p><h2>Storage growth</h2></div><StatusBadge variant="success">Operational</StatusBadge></div>
          <div className="storage-insight-summary"><strong>{metrics.storageUsedGb} <span>GB</span></strong><span className="trend-note"><span>+19.6%</span> over the last 6 months</span></div>
          <Sparkline values={storageSeries.map((point) => point.value)} label="Platform storage trend from July to December" className="dashboard-sparkline admin-sparkline" />
          <div className="chart-labels">{storageSeries.map((point) => <span key={point.label}>{point.label}</span>)}</div>
          <div className="admin-platform-summary"><span><span className="platform-dot success" />Registration {mockService.getPlatformSettings().registrationEnabled ? "open" : "closed"}</span><span><span className={`platform-dot ${mockService.getPlatformSettings().maintenanceMode ? "warning" : "success"}`} />Maintenance {mockService.getPlatformSettings().maintenanceMode ? "enabled" : "off"}</span></div>
        </article>
        <section className="panel-card admin-attention-panel">
          <div className="section-heading"><div><p className="eyebrow">Follow up</p><h2>Account attention</h2></div><Link href="/admin/users">View users</Link></div>
          {attentionUsers.length ? <div className="attention-list">{attentionUsers.map((user) => <Link href="/admin/users" className="attention-row" key={user.id}><span className={`attention-status ${user.status.toLowerCase()}`}><AlertTriangle size={16} /></span><span><strong>{user.name}</strong><small>{user.status} · last active {user.lastActive}</small></span><span className="attention-arrow">›</span></Link>)}</div> : <p className="muted-note">No accounts need attention.</p>}
          <div className="admin-quick-links"><Link href="/admin/users"><Users size={16} />User management</Link><Link href="/admin/settings"><Settings size={16} />System settings</Link><Link href="/admin/audit-logs"><ShieldCheck size={16} />Audit logs</Link></div>
        </section>
      </section>

      <section className="panel-card admin-audit-preview">
        <div className="section-heading"><div><p className="eyebrow">Traceability</p><h2>Recent audit events</h2></div><Link href="/admin/audit-logs">Open audit logs</Link></div>
        <AuditTable events={audit.slice(0, 5)} />
      </section>
    </>
  );
}

function AdminUsersPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [role, setRole] = useState("All");
  const users = mockService.getAdminUsers();
  const filteredUsers = users.filter((user) => {
    const text = `${user.name} ${user.email}`.toLocaleLowerCase();
    return text.includes(query.trim().toLocaleLowerCase())
      && (status === "All" || user.status === status)
      && (role === "All" || user.role === role);
  });

  return (
    <>
      <PageHeader eyebrow="System Administration" title="User management" description="Review account status and storage summaries. Email addresses are masked in this mock console." />
      <div className="admin-table-summary"><span><Users size={17} />{users.length} accounts</span><span><AlertTriangle size={17} />{users.filter((user) => user.status !== "Active").length} require review</span><span><HardDrive size={17} />{mockService.getAdminMetrics().storageUsedGb} GB total storage</span></div>
      <div className="admin-filter-bar">
        <label className="scope-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or email" aria-label="Search users" /></label>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by account status"><option>All</option><option>Active</option><option>Unverified</option><option>Suspended</option></select>
        <select value={role} onChange={(event) => setRole(event.target.value)} aria-label="Filter by role"><option>All</option><option value="user">User</option><option value="system_admin">System Admin</option></select>
        <span className="filter-result-count">{filteredUsers.length} results</span>
      </div>
      {filteredUsers.length ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Account</th><th>Role</th><th>Status</th><th>Storage</th><th>Last active</th></tr></thead>
            <tbody>{filteredUsers.map((user) => <tr key={user.id}><td><strong>{user.name}</strong><span>{maskEmail(user.email)}</span></td><td>{user.role === "system_admin" ? "System Admin" : "User"}</td><td><StatusBadge variant={user.status === "Active" ? "success" : user.status === "Unverified" ? "warning" : "danger"}>{user.status}</StatusBadge></td><td>{user.storageGb.toFixed(1)} GB</td><td>{user.lastActive}</td></tr>)}</tbody>
          </table>
        </div>
      ) : <EmptyState title="No users found" text="Try a different search or account filter." />}
    </>
  );
}

function maskEmail(email: string): string {
  const [local = "", domain = "example.test"] = email.split("@");
  return `${local.slice(0, 1)}•••@${domain}`;
}

function AdminSettingsPage() {
  const initial = mockService.getPlatformSettings();
  const [settings, setSettings] = useState(initial);
  const [feedback, setFeedback] = useState("");
  const update = <K extends keyof PlatformSettings>(key: K, value: PlatformSettings[K]) => {
    setSettings((current) => ({ ...current, [key]: value }));
  };

  return (
    <>
      <PageHeader eyebrow="System Administration" title="System settings" description="Review platform-wide defaults. Changes are local to this mock frontend session." />
      <div className="admin-settings-grid">
        <section className="settings-card admin-setting-card"><div className="settings-section-heading"><div><p className="eyebrow">Account access</p><h2>Registration and publishing</h2></div><span className="settings-section-icon"><Users size={18} /></span></div>
          <AdminToggle label="Allow new registrations" detail="Controls whether new accounts may be created." checked={settings.registrationEnabled} onChange={(value) => update("registrationEnabled", value)} />
          <AdminToggle label="Allow public publishing" detail="Allows authorized users to publish selected resources." checked={settings.publicPublishingEnabled} onChange={(value) => update("publicPublishingEnabled", value)} />
        </section>
        <section className="settings-card admin-setting-card"><div className="settings-section-heading"><div><p className="eyebrow">Storage policy</p><h2>Upload and quota defaults</h2></div><span className="settings-section-icon green"><HardDrive size={18} /></span></div>
          <label className="field"><span>Maximum upload size (GB)</span><input type="number" min="1" max="100" value={settings.maxUploadSizeGb} onChange={(event) => update("maxUploadSizeGb", Number(event.target.value))} /></label>
          <label className="field"><span>Default account quota (GB)</span><input type="number" min="1" max="10000" value={settings.defaultQuotaGb} onChange={(event) => update("defaultQuotaGb", Number(event.target.value))} /></label>
          <label className="field"><span>Trash retention (days)</span><input type="number" min="1" max="365" value={settings.retentionDays} onChange={(event) => update("retentionDays", Number(event.target.value))} /></label>
        </section>
        <section className="settings-card admin-setting-card maintenance-setting"><div className="settings-section-heading"><div><p className="eyebrow">Platform health</p><h2>Maintenance mode</h2></div><span className="settings-section-icon orange"><ShieldCheck size={18} /></span></div><AdminToggle label="Enable maintenance mode" detail="A mock status only; no service traffic is affected." checked={settings.maintenanceMode} onChange={(value) => update("maintenanceMode", value)} /></section>
      </div>
      <div className="admin-settings-footer"><span>Configuration changes do not affect a backend service.</span><button className="button primary" onClick={() => { mockService.updatePlatformSettings(settings); setFeedback("Platform settings saved in this browser session."); }}>Save platform settings</button></div>
      {feedback && <p className="inline-feedback" role="status">{feedback}</p>}
    </>
  );
}

function AdminToggle({ label, detail, checked, onChange }: { label: string; detail: string; checked: boolean; onChange: (value: boolean) => void }) {
  return <label className="setting-toggle"><span><strong>{label}</strong><small>{detail}</small></span><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} /></label>;
}

function AuditLogsPage() {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("All");
  const [result, setResult] = useState("All");
  const events = mockService.getAuditEvents();
  const visibleEvents = useMemo(() => events.filter((event) => {
    const matchesText = `${event.actor} ${event.action} ${event.scope}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
    return matchesText && (scope === "All" || event.scope === scope) && (result === "All" || event.result === result);
  }), [events, query, scope, result]);
  const scopes = ["All", ...new Set(events.map((event) => event.scope))];

  return (
    <>
      <PageHeader eyebrow="System Administration" title="Audit logs" description="Administrative and security event metadata only. File contents and private resource previews are never shown here." />
      <div className="admin-table-summary"><span><ShieldCheck size={17} />{events.length} recorded events</span><span><span className="audit-dot success" />{events.filter((event) => event.result === "Success").length} successful</span><span><span className="audit-dot warning" />{events.filter((event) => event.result === "Review").length} need review</span></div>
      <div className="admin-filter-bar">
        <label className="scope-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search actor, action or scope" aria-label="Search audit events" /></label>
        <select value={scope} onChange={(event) => setScope(event.target.value)} aria-label="Filter audit scope">{scopes.map((item) => <option key={item}>{item}</option>)}</select>
        <select value={result} onChange={(event) => setResult(event.target.value)} aria-label="Filter event result"><option>All</option><option>Success</option><option>Review</option></select>
      </div>
      {visibleEvents.length ? <div className="admin-table-wrap"><AuditTable events={visibleEvents} /></div> : <EmptyState title="No audit events match" text="Try adjusting the search or filters." />}
    </>
  );
}

function AuditTable({ events }: { events: ReturnType<typeof mockService.getAuditEvents> }) {
  return (
    <table className="admin-table audit-table">
      <thead><tr><th>Event</th><th>Actor</th><th>Scope</th><th>Time</th><th>Result</th></tr></thead>
      <tbody>{events.map((event) => <tr key={event.id}><td><strong>{event.action}</strong></td><td>{event.actor}</td><td>{event.scope}</td><td>{event.time}</td><td><StatusBadge variant={event.result === "Success" ? "success" : "warning"}>{event.result}</StatusBadge></td></tr>)}</tbody>
    </table>
  );
}
