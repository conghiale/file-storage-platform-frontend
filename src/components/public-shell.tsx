"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="public-shell">
      <header className="public-header">
        <Link href="/explore" className="public-brand"><span className="brand-mark">V</span><strong>VaultSpace</strong></Link>
        <nav aria-label="Public navigation">
          <Link href="/explore" aria-current={pathname === "/explore" ? "page" : undefined}>Explore</Link>
          <Link href="/explore/files" aria-current={pathname?.startsWith("/explore/files") ? "page" : undefined}>Public Files</Link>
          <Link href="/explore/collections" aria-current={pathname?.startsWith("/explore/collections") ? "page" : undefined}>Public Collections</Link>
        </nav>
        <div className="public-actions"><Link href="/login" className="button ghost">Login</Link><Link href="/register" className="button primary">Get Started</Link></div>
      </header>
      <main>{children}</main>
      <footer className="public-footer"><strong>VaultSpace</strong><span>Public discovery for approved content.</span><nav aria-label="Information links"><span aria-disabled="true" title="Not available yet">Privacy <small>Unavailable</small></span><span aria-disabled="true" title="Not available yet">Terms <small>Unavailable</small></span><span aria-disabled="true" title="Not available yet">Help <small>Unavailable</small></span></nav></footer>
    </div>
  );
}
