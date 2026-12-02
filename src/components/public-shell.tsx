"use client";

import Link from "next/link";

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-shell">
      <header className="public-header">
        <Link href="/explore" className="public-brand"><span className="brand-mark">V</span><strong>VaultSpace</strong></Link>
        <nav><Link href="/explore">Explore</Link><Link href="/explore/files">Public Files</Link><Link href="/explore/collections">Public Collections</Link></nav>
        <div className="public-actions"><Link href="/login" className="button ghost">Login</Link><Link href="/register" className="button primary">Get Started</Link></div>
      </header>
      <main>{children}</main>
      <footer className="public-footer"><strong>VaultSpace</strong><span>Public discovery for approved content.</span><nav><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Help</a></nav></footer>
    </div>
  );
}
