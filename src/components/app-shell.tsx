"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  ChevronDown,
  Clock3,
  Folder,
  HardDrive,
  Menu,
  Search,
  Settings,
  Share2,
  Shield,
  Star,
  Trash2,
  Upload,
  UserRound,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { mockService } from "@/lib/mock-service";
import type { MockRole } from "@/lib/types";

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

const adminLinks = [
  { href: "/admin", label: "Admin Dashboard", icon: HardDrive },
  { href: "/admin/users", label: "User Management", icon: Users },
  { href: "/admin/settings", label: "System Settings", icon: Settings },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: Shield },
];

interface AppShellContextValue {
  role: MockRole;
  setRole: (role: MockRole) => void;
  unreadCount: number;
  refreshNotifications: () => void;
}

const AppShellContext = createContext<AppShellContextValue | null>(null);

export function useAppShell() {
  const context = useContext(AppShellContext);
  if (!context) throw new Error("useAppShell must be used within AppShell.");
  return context;
}

function applyTheme(theme: "Light" | "Dark" | "System") {
  document.documentElement.dataset.theme = theme.toLowerCase();
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [role, setRole] = useState<MockRole>(() => mockService.getCurrentUser().role);
  const [unreadCount, setUnreadCount] = useState(() => mockService.getUnreadNotificationCount());
  const currentUser = mockService.getCurrentUser();
  const stats = mockService.getDashboardStats();

  const refreshNotifications = () => setUnreadCount(mockService.getUnreadNotificationCount());
  const changeRole = (nextRole: MockRole) => {
    mockService.setCurrentUserRole(nextRole);
    setRole(nextRole);
    setMenuOpen(false);
    if (nextRole === "user" && pathname.startsWith("/admin")) router.push("/app");
  };

  useEffect(() => {
    applyTheme(mockService.getPreferences().theme);
    return () => {
      document.documentElement.dataset.theme = "light";
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const renderLink = ({ href, label, icon: Icon }: { href: string; label: string; icon: LucideIcon }) => {
    const active = pathname === href || (href !== "/app" && pathname.startsWith(`${href}/`));
    return (
      <Link key={href} href={href} className={`nav-link ${active ? "active" : ""}`} aria-current={active ? "page" : undefined} onClick={() => setDrawerOpen(false)}>
        <Icon size={18} />
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <AppShellContext.Provider value={{ role, setRole: changeRole, unreadCount, refreshNotifications }}>
      <div className="app-shell">
        {drawerOpen && <button className="drawer-overlay" aria-label="Close navigation" onClick={() => setDrawerOpen(false)} />}
        <aside className={`sidebar ${drawerOpen ? "open" : ""}`}>
          <div className="brand-row">
            <Link href="/app" className="brand-mark" aria-label="VaultSpace Dashboard">V</Link>
            <span className="brand-name">VaultSpace</span>
            <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={() => setDrawerOpen(false)}><X size={18} /></button>
          </div>
          <nav aria-label="Workspace">
            <p className="nav-heading">Workspace</p>
            {workspaceLinks.map(renderLink)}
            <p className="nav-heading">Manage</p>
            {manageLinks.map(renderLink)}
            {role === "system_admin" && (
              <>
                <p className="nav-heading">Administration</p>
                {adminLinks.map(renderLink)}
              </>
            )}
          </nav>
          <div className="sidebar-footer">
            <Link href="/app/settings/profile" className={`nav-link ${pathname.startsWith("/app/settings/profile") ? "active" : ""}`}><Settings size={18} /><span>Settings</span></Link>
            <Link href="/app/settings/security" className={`nav-link ${pathname.startsWith("/app/settings/security") ? "active" : ""}`}><Shield size={18} /><span>Security</span></Link>
            <div className="sidebar-storage">
              <div><span>Storage</span><strong>{stats.storagePercent}%</strong></div>
              <div className="sidebar-storage-track" role="progressbar" aria-label="Storage used" aria-valuenow={stats.storagePercent} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${stats.storagePercent}%` }} /></div>
              <small>{stats.storageUsedGb} GB of {stats.storageQuotaGb} GB</small>
            </div>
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
              <Link href="/app/notifications" className="icon-button notification-link" aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}>
                <Bell size={19} />
                {unreadCount > 0 && <span className="notification-count">{unreadCount}</span>}
              </Link>
              <Link href="/app/drive" className="upload-button"><Upload size={17} /><span>Upload</span></Link>
              <div className="profile-menu-wrapper" ref={menuRef}>
                <button className="profile-button" aria-label="User menu" aria-haspopup="true" aria-expanded={menuOpen} aria-controls="profile-menu" onClick={() => setMenuOpen((open) => !open)}>
                  <span className="profile-initials">{currentUser.initials}</span>
                  <ChevronDown size={14} />
                </button>
                {menuOpen && (
                  <div className="profile-menu" id="profile-menu">
                    <div className="profile-menu-identity"><strong>{currentUser.name}</strong><span>{currentUser.email}</span><small>{role === "system_admin" ? "System Admin" : "User"}</small></div>
                    <Link href="/app/settings/profile" onClick={() => setMenuOpen(false)}><UserRound size={16} />Profile</Link>
                    <Link href="/app/settings/preferences" onClick={() => setMenuOpen(false)}><Settings size={16} />Preferences</Link>
                    <Link href="/app/settings/security" onClick={() => setMenuOpen(false)}><Shield size={16} />Security</Link>
                    <Link href="/app/notifications" onClick={() => setMenuOpen(false)}><Bell size={16} />Notifications{unreadCount > 0 && <span className="menu-count">{unreadCount}</span>}</Link>
                    {role === "system_admin" && <Link href="/admin" onClick={() => setMenuOpen(false)}><HardDrive size={16} />Admin Dashboard</Link>}
                    <button className="role-switch" onClick={() => changeRole(role === "user" ? "system_admin" : "user")}>
                      {role === "user" ? "Switch to System Admin" : "Switch to User"}
                    </button>
                    <Link className="sign-out-link" href="/explore" onClick={() => { mockService.setCurrentUserRole("user"); setRole("user"); setMenuOpen(false); }}>Sign out</Link>
                  </div>
                )}
              </div>
            </div>
          </header>
          <main className="workspace-main">{children}</main>
        </div>
      </div>
    </AppShellContext.Provider>
  );
}
