"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { mockService } from "@/lib/mock-service";
import { EmptyState, TypeIcon } from "./ui";

export function PublicPages({ segments }: { segments: string[] }) {
  const path = segments.join("/");
  if (!path) return <Explore />;
  if (path === "files") return <PublicFiles />;
  if (path.startsWith("files/")) return <PublicFileDetail slug={segments[1]} />;
  if (path === "collections") return <PublicCollections />;
  if (path.startsWith("collections/")) return <PublicCollectionDetail slug={segments[1]} />;
  return <EmptyState title="Public page unavailable" text="This public resource could not be found." />;
}

function Explore() {
  const files = mockService.getPublicFiles();
  const collections = mockService.getPublicCollections();
  return (
    <>
      <section className="explore-hero"><p className="eyebrow">Discover approved public content</p><h1>Find useful files, guides and resources</h1><form action="/explore/files" className="explore-search"><Search size={20} /><input name="q" placeholder="Search public files" /></form></section>
      <section className="public-section"><div className="section-heading"><h2>Recently published</h2><Link href="/explore/files">Browse all</Link></div><div className="public-grid">{files.slice(0, 3).map((file) => <Link className="public-card" href={`/explore/files/${file.slug}`} key={file.slug}><div className="public-card-preview"><TypeIcon type={file.type.toLowerCase() as "pdf" | "image" | "document"} size={34} /></div><strong>{file.name}</strong><span>{file.type} · {file.size}</span><p>by {file.publisher}</p></Link>)}</div></section>
      <section className="public-section"><div className="section-heading"><h2>Browse by category</h2></div><div className="category-grid">{["Documents", "Images", "PDF", "Collections"].map((category) => <Link href="/explore/files" className="category-card" key={category}><strong>{category}</strong><span>Browse approved resources</span></Link>)}</div></section>
      <section className="public-section"><div className="section-heading"><h2>Public collections</h2><Link href="/explore/collections">View all</Link></div><div className="public-grid">{collections.map((collection) => <Link className="public-card" href={`/explore/collections/${collection.slug}`} key={collection.slug}><div className="collection-preview">VS</div><strong>{collection.name}</strong><span>{collection.count} resources</span><p>{collection.description}</p></Link>)}</div></section>
    </>
  );
}

function PublicFiles() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const files = mockService.getPublicFiles().filter((file) => (type === "All" || file.type === type) && file.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="public-section public-page"><div className="page-heading"><div><p className="eyebrow">Public discovery</p><h1>Public Files</h1></div></div><div className="public-filters"><label><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search public files" /></label><select value={type} onChange={(event) => setType(event.target.value)}><option>All</option><option>PDF</option><option>Image</option><option>Document</option></select></div>{files.length ? <div className="public-grid">{files.map((file) => <Link className="public-card" href={`/explore/files/${file.slug}`} key={file.slug}><div className="public-card-preview"><TypeIcon type={file.type.toLowerCase() as "pdf" | "image" | "document"} size={34} /></div><strong>{file.name}</strong><span>{file.type} · {file.size}</span><p>by {file.publisher} · {file.date}</p></Link>)}</div> : <EmptyState title="No public files" text="Try a broader search or another category." />}</section>
  );
}

function PublicFileDetail({ slug }: { slug: string }) {
  const file = mockService.getPublicFiles().find((item) => item.slug === slug);
  if (!file) return <section className="public-section"><EmptyState title="Public file unavailable" text="This file may be unpublished or its link is no longer valid." /></section>;
  return (
    <section className="public-detail public-section">
      <div className="breadcrumb"><Link href="/explore">Explore</Link><span>/</span><Link href="/explore/files">Public Files</Link><span>/</span>{file.name}</div>
      <div className="public-detail-layout"><div className="public-preview"><TypeIcon type={file.type.toLowerCase() as "pdf" | "image" | "document"} size={64} /><h2>{file.name}</h2><p>Approved public preview</p></div><aside className="public-meta"><h1>{file.name}</h1><p>{file.description}</p><dl><div><dt>Publisher</dt><dd>{file.publisher}</dd></div><div><dt>Published</dt><dd>{file.date}</dd></div><div><dt>Size</dt><dd>{file.size}</dd></div></dl>{file.download ? <button className="button primary full" onClick={() => alert("Mock public download")}>Download</button> : <button className="button secondary full" disabled>Download restricted</button>}</aside></div>
    </section>
  );
}

function PublicCollections() {
  const collections = mockService.getPublicCollections();
  return <section className="public-section public-page"><div className="page-heading"><div><p className="eyebrow">Curated resources</p><h1>Public Collections</h1></div></div><div className="public-grid">{collections.map((collection) => <Link className="public-card" href={`/explore/collections/${collection.slug}`} key={collection.slug}><div className="collection-preview">VS</div><strong>{collection.name}</strong><span>{collection.count} resources</span><p>{collection.description}</p></Link>)}</div></section>;
}

function PublicCollectionDetail({ slug }: { slug: string }) {
  const collection = mockService.getPublicCollections().find((item) => item.slug === slug);
  if (!collection) return <section className="public-section"><EmptyState title="Collection unavailable" text="This collection is not currently public." /></section>;
  return <section className="public-section public-page"><div className="breadcrumb"><Link href="/explore">Explore</Link><span>/</span><Link href="/explore/collections">Collections</Link><span>/</span>{collection.name}</div><h1>{collection.name}</h1><p>{collection.description}</p><div className="public-grid">{mockService.getPublicFiles().slice(0, 3).map((file) => <Link className="public-card" href={`/explore/files/${file.slug}`} key={file.slug}><div className="public-card-preview"><TypeIcon type={file.type.toLowerCase() as "pdf" | "image" | "document"} size={34} /></div><strong>{file.name}</strong><span>{file.type} · {file.size}</span></Link>)}</div></section>;
}
