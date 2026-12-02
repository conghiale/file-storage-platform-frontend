"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity, Bell, ChevronDown, Clock3, Folder, HardDrive, Menu, Search,
  Settings, Share2, Shield, Star, Trash2, Upload, UserRound, Users, X,
} from "lucide-react";
import { useState } from "react";

const workspaceLinks = [
  { href: "/app", label: "Dashboard", icon: HardDrive },
  { href: "/app/drive", label: "My Drive", icon: Folder },
  { href: "/app/shared-with-me", label: "Shared with me", icon: Share2 },
  { href: "/app/recent", label: "Recent", icon: Clock3 },
  { href: "/app/starred", label: "Starred", icon: Star },
  { href: "/app/groups", label: "Group Spaces", icon: Users },
];

const manageLinks = [
  { href: "/app/shared-by-me", label: "Shared by me", icon: Share2 },
  { href: "/app/activity", label: "Activity", icon: Activity },
  { href: "/app/trash", label: "Recycle Bin", icon: Trash2 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const renderLink = ({ href, label, icon: Icon }: (typeof workspaceLinks)[number]) => (
    <Link key={href} href={href} className={`nav-link ${pathname === href ? "active" : ""}`} onClick={() => setDrawerOpen(false)}>
      <Icon size={18} />
      <span>{label}</span>
    </Link>
  );

  return (
    <div className="app-shell">
      {drawerOpen && <button className="drawer-overlay" aria-label="Close navigation" onClick={() => setDrawerOpen(false)} />}
      <aside className={`sidebar ${drawerOpen ? "open" : ""}`}>
        <div className="brand-row">
          <Link href="/app" className="brand-mark">V</Link>
          <span className="brand-name">VaultSpace</span>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={() => setDrawerOpen(false)}><X size={18} /></button>
        </div>
        <nav aria-label="Workspace">
          <p className="nav-heading">Workspace</p>
          {workspaceLinks.map(renderLink)}
          <p className="nav-heading">Manage</p>
          {manageLinks.map(renderLink)}
        </nav>
        <div className="sidebar-footer">
          <Link href="/app/settings/profile" className="nav-link"><Settings size={18} /><span>Settings</span></Link>
          <Link href="/app/settings/security" className="nav-link"><Shield size={18} /><span>Security</span></Link>
        </div>
      </aside>
      <div className="workspace">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setDrawerOpen(true)}><Menu size={20} /></button>
          <form className="global-search" action="/app/search">
            <Search size={18} />
            <input name="q" aria-label="Search VaultSpace" placeholder="Search files and folders" />
          </form>
          <div className="topbar-actions">
            <Link href="/app/notifications" className="icon-button" aria-label="Notifications"><Bell size={19} /></Link>
            <Link href="/app/drive" className="upload-button"><Upload size={17} /><span>Upload</span></Link>
            <button className="profile-button" aria-label="User menu"><UserRound size={17} /><ChevronDown size={14} /></button>
          </div>
        </header>
        <main className="workspace-main">{children}</main>
      </div>
    </div>
  );
}
