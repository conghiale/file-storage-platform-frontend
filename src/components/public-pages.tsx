"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Archive,
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
  Files,
  Image as ImageIcon,
  Search,
  Sheet,
} from "lucide-react";
import { mockService } from "@/lib/mock-service";
import type { PublicCoverTheme, PublicFile, PublicFileSort, PublicFileType } from "@/lib/types";
import { EmptyState, TypeIcon } from "./ui";

const categoryDetails: {
  type: PublicFileType;
  description: string;
  Icon: typeof FileText;
}[] = [
  { type: "PDF", description: "Reports and reference guides", Icon: FileText },
  { type: "Image", description: "Approved public artwork", Icon: ImageIcon },
  { type: "Document", description: "Guides and working templates", Icon: Files },
  { type: "Spreadsheet", description: "Reusable data templates", Icon: Sheet },
  { type: "Archive", description: "Downloadable resource packs", Icon: Archive },
];

const fileTypes: PublicFileType[] = ["PDF", "Image", "Document", "Spreadsheet", "Archive"];
const sortOptions: PublicFileSort[] = ["recent", "name", "size"];
const pageSize = 8;

function isPublicFileType(value: string): value is PublicFileType {
  return fileTypes.includes(value as PublicFileType);
}

function isPublicFileSort(value: string): value is PublicFileSort {
  return sortOptions.includes(value as PublicFileSort);
}

function formatPublishedDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

function PreviewArtwork({ name, type, theme }: {
  name: string;
  type: PublicFile["type"] | "Collection";
  theme: PublicCoverTheme;
}) {
  const title = name.replace(/\.[^.]+$/, "");
  return (
    <div className={`public-art public-art--${theme}`} role="img" aria-label={`${type === "Collection" ? "Collection cover" : `${type} artwork preview`} for ${name}`}>
      <span className="art-kicker">{type === "Collection" ? "CURATED COLLECTION" : `${type} · PUBLIC RESOURCE`}</span>
      <strong>{title}</strong>
      <span className="art-lines" aria-hidden="true"><i /><i /><i /></span>
    </div>
  );
}

function PublicFileCard({ file, variant = "" }: { file: PublicFile; variant?: string }) {
  return (
    <Link className={`public-card ${variant}`} href={`/explore/files/${file.slug}`}>
      <PreviewArtwork name={file.name} type={file.type} theme={file.coverTheme} />
      <div className="public-card-copy">
        <div className="public-card-title"><TypeIcon type={file.type.toLowerCase()} size={17} /><strong>{file.name}</strong></div>
        <span>{file.type} · {file.size}</span>
        <p>{file.publisher} · {formatPublishedDate(file.publishedAt)}</p>
        {variant === "featured-main" && <p className="featured-description">{file.description}</p>}
      </div>
    </Link>
  );
}

export function PublicPages({
  segments,
  query = "",
  type = "All",
  sort = "recent",
}: {
  segments: string[];
  query?: string;
  type?: string;
  sort?: string;
}) {
  const path = segments.join("/");
  if (!path) return <Explore />;
  if (path === "files") {
    const validType = type === "All" || isPublicFileType(type) ? type : "All";
    const validSort = isPublicFileSort(sort) ? sort : "recent";
    return (
      <PublicFiles
        key={`${query}-${validType}-${validSort}`}
        initialQuery={query}
        initialType={validType}
        initialSort={validSort}
      />
    );
  }
  if (path.startsWith("files/")) return <PublicFileDetail slug={segments[1]} />;
  if (path === "collections") return <PublicCollections />;
  if (path.startsWith("collections/")) return <PublicCollectionDetail slug={segments[1]} />;
  return <EmptyState title="Public page unavailable" text="This public resource could not be found." />;
}

function Explore() {
  const files = mockService.getPublicFiles();
  const featuredFiles = mockService.getFeaturedPublicFiles();
  const recentFiles = mockService.getRecentlyPublished(8);
  const collections = mockService.getPublicCollections();
  const categoryCounts = mockService.getPublicCategoryCounts();

  return (
    <>
      <section className="explore-hero">
        <div className="explore-hero-inner">
          <p className="eyebrow"><span className="discovery-mark" /> Discover · Public content</p>
          <h1>Your Space. Your Data. Your Control.</h1>
          <p className="explore-intro">Explore files and collections that their owners have intentionally published for everyone. Private workspaces stay private.</p>
          <form action="/explore/files" method="get" className="explore-search">
            <Search size={20} aria-hidden="true" />
            <input name="q" aria-label="Search public files" placeholder="Search public files and guides" />
            <button type="submit" className="button primary">Search</button>
          </form>
          <div className="explore-hero-actions"><Link href="/register" className="button secondary">Get started <ArrowRight size={16} /></Link><span>Discover approved public resources</span></div>
          <div className="explore-metrics" aria-label="Public catalog totals">
            <div><strong>{files.length}</strong><span>public files</span></div>
            <div><strong>{collections.length}</strong><span>public collections</span></div>
            <div><strong>{categoryDetails.length}</strong><span>file categories</span></div>
          </div>
        </div>
      </section>

      <section className="public-section featured-section">
        <div className="section-heading"><div><p className="eyebrow">Curated for discovery</p><h2>Featured public content</h2></div><Link href="/explore/files">Explore all files <ArrowRight size={15} /></Link></div>
        {featuredFiles.length ? (
          <div className="featured-layout">
            {featuredFiles[0] && <PublicFileCard file={featuredFiles[0]} variant="featured-main" />}
            <div className="featured-side">{featuredFiles.slice(1, 3).map((file) => <PublicFileCard file={file} variant="featured-small" key={file.slug} />)}</div>
          </div>
        ) : <EmptyState title="No featured resources yet" text="Publicly featured resources will appear here." />}
      </section>

      <section className="public-section category-section">
        <div className="section-heading"><div><p className="eyebrow">Find your format</p><h2>Browse by category</h2></div></div>
        <div className="category-grid">
          {categoryDetails.map(({ type: category, description, Icon }) => (
            <Link href={`/explore/files?type=${encodeURIComponent(category)}`} className="category-card" key={category}>
              <span className="category-icon"><Icon size={20} aria-hidden="true" /></span>
              <strong>{category === "PDF" ? "PDFs" : `${category}s`}</strong>
              <span>{categoryCounts[category]} {categoryCounts[category] === 1 ? "resource" : "resources"} · {description}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="public-section recent-section">
        <div className="section-heading"><div><p className="eyebrow">Fresh from the community</p><h2>Recently published</h2></div><Link href="/explore/files">Browse all <ArrowRight size={15} /></Link></div>
        <div className="public-grid">{recentFiles.map((file) => <PublicFileCard file={file} key={file.slug} />)}</div>
      </section>

      <section className="public-section collection-section">
        <div className="section-heading"><div><p className="eyebrow">Curated sets</p><h2>Public collections</h2></div><Link href="/explore/collections">View all <ArrowRight size={15} /></Link></div>
        <div className="public-grid collection-grid">{collections.map((collection) => (
          <Link className="public-card collection-card" href={`/explore/collections/${collection.slug}`} key={collection.slug}>
            <PreviewArtwork name={collection.name} type="Collection" theme={collection.coverTheme} />
            <div className="public-card-copy"><strong>{collection.name}</strong><span>{collection.count} public resources</span><p>{collection.description}</p></div>
          </Link>
        ))}</div>
      </section>
    </>
  );
}

function PublicFiles({
  initialQuery,
  initialType,
  initialSort,
}: {
  initialQuery: string;
  initialType: PublicFileType | "All";
  initialSort: PublicFileSort;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState<PublicFileType | "All">(initialType);
  const [sort, setSort] = useState<PublicFileSort>(initialSort);
  const [page, setPage] = useState(1);
  const results = mockService.searchPublicFiles({ query, type, sort });
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
  const visibleFiles = results.slice((page - 1) * pageSize, page * pageSize);

  return (
    <section className="public-section public-page public-files-page">
      <div className="page-heading"><div><p className="eyebrow">Discover approved public content</p><h1>Public Files</h1><p>Search and browse files their owners have chosen to publish.</p></div></div>
      <form action="/explore/files" method="get" className="public-filters">
        <label className="public-filter-search"><Search size={17} aria-hidden="true" /><input name="q" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search name, description or publisher" aria-label="Search public files" /><button className="filter-submit" type="submit">Search</button></label>
        <label className="sr-only" htmlFor="public-file-type">Filter by file type</label>
        <select id="public-file-type" name="type" value={type} onChange={(event) => { const value = event.target.value; setType(value === "All" || isPublicFileType(value) ? value : "All"); setPage(1); }}>
          <option value="All">All types</option>{fileTypes.map((fileType) => <option value={fileType} key={fileType}>{fileType}</option>)}
        </select>
        <label className="sr-only" htmlFor="public-file-sort">Sort public files</label>
        <select id="public-file-sort" name="sort" value={sort} onChange={(event) => { const value = event.target.value; setSort(isPublicFileSort(value) ? value : "recent"); setPage(1); }}>
          <option value="recent">Most recent</option><option value="name">Name A–Z</option><option value="size">Smallest first</option>
        </select>
      </form>
      <div className="public-results-summary"><span>{results.length} {results.length === 1 ? "public file" : "public files"}</span>{query && <span>matching “{query}”</span>}</div>
      {visibleFiles.length ? (
        <div className="public-grid">{visibleFiles.map((file) => <PublicFileCard file={file} key={file.slug} />)}</div>
      ) : (
        <EmptyState title="No public files found" text="Try another search term or clear the selected category." action={<button className="button secondary" type="button" onClick={() => { setQuery(""); setType("All"); setPage(1); }}>Clear search and filters</button>} />
      )}
      {results.length > pageSize && <nav className="pagination" aria-label="Public files pages">
        <button className="button secondary" type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}><ChevronLeft size={16} /> Previous</button>
        <span aria-live="polite">Page {page} of {pageCount}</span>
        <button className="button secondary" type="button" aria-label="Next page" disabled={page === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}>Next <ChevronRight size={16} /></button>
      </nav>}
    </section>
  );
}

function PublicFileDetail({ slug }: { slug: string }) {
  const file = mockService.getPublicFile(slug);
  const [downloadMessage, setDownloadMessage] = useState("");
  if (!file) return <section className="public-section public-page"><EmptyState title="Public file unavailable" text="This file may be unpublished or its link is no longer valid." /></section>;

  const relatedFiles = mockService.getPublicFiles()
    .filter((item) => item.slug !== file.slug)
    .sort((left, right) => Number(right.type === file.type) - Number(left.type === file.type) || right.publishedAt.localeCompare(left.publishedAt))
    .slice(0, 3);

  return (
    <section className="public-section public-detail-page">
      <div className="breadcrumb"><Link href="/explore">Explore</Link><span>/</span><Link href="/explore/files">Public Files</Link><span>/</span><span aria-current="page">{file.name}</span></div>
      <div className="public-detail-layout">
        <div className="public-preview"><PreviewArtwork name={file.name} type={file.type} theme={file.coverTheme} /><div className="preview-caption"><span><TypeIcon type={file.type.toLowerCase()} size={16} /> {file.type} preview</span><span>Publicly published</span></div></div>
        <aside className="public-meta"><p className="eyebrow">Public file</p><h1>{file.name}</h1><p>{file.description}</p><dl>
          <div><dt>Publisher</dt><dd>{file.publisher}</dd></div><div><dt>Published</dt><dd><CalendarDays size={14} /> {formatPublishedDate(file.publishedAt)}</dd></div><div><dt>Type and size</dt><dd>{file.type} · {file.size}</dd></div><div><dt>Public download</dt><dd>{file.download ? "Available" : "Not enabled"}</dd></div>
        </dl>
        {file.download ? <button className="button primary full" type="button" onClick={() => setDownloadMessage("Downloads are represented by mock policy and are not available in this frontend prototype.")}>Download</button> : <p className="policy-note">The publisher has not enabled public downloads for this file.</p>}
        {downloadMessage && <p className="mock-notice" role="status">{downloadMessage}</p>}</aside>
      </div>
      <section className="related-section"><div className="section-heading"><div><p className="eyebrow">Keep exploring</p><h2>Related public resources</h2></div><Link href="/explore/files">Browse all <ArrowRight size={15} /></Link></div><div className="public-grid">{relatedFiles.map((item) => <PublicFileCard file={item} key={item.slug} />)}</div></section>
    </section>
  );
}

function PublicCollections() {
  const collections = mockService.getPublicCollections();
  return (
    <section className="public-section public-page public-collections-page">
      <div className="page-heading"><div><p className="eyebrow">Curated public resources</p><h1>Public Collections</h1><p>Hand-picked sets of resources that are individually published for public discovery.</p></div></div>
      {collections.length ? <div className="public-grid collection-grid">{collections.map((collection) => (
        <Link className="public-card collection-card" href={`/explore/collections/${collection.slug}`} key={collection.slug}>
          <PreviewArtwork name={collection.name} type="Collection" theme={collection.coverTheme} />
          <div className="public-card-copy"><strong>{collection.name}</strong><span>{collection.count} public resources</span><p>{collection.description}</p></div>
        </Link>
      ))}</div> : <EmptyState title="No public collections yet" text="Collections will appear here when they are curated and published." />}
    </section>
  );
}

function PublicCollectionDetail({ slug }: { slug: string }) {
  const collection = mockService.getPublicCollection(slug);
  if (!collection) return <section className="public-section public-page"><EmptyState title="Collection unavailable" text="This collection is not currently public." /></section>;

  return (
    <section className="public-section public-page public-collection-detail">
      <div className="breadcrumb"><Link href="/explore">Explore</Link><span>/</span><Link href="/explore/collections">Collections</Link><span>/</span><span aria-current="page">{collection.name}</span></div>
      <div className="collection-detail-heading"><PreviewArtwork name={collection.name} type="Collection" theme={collection.coverTheme} /><div><p className="eyebrow">Public collection · {collection.count} resources</p><h1>{collection.name}</h1><p>{collection.description}</p></div></div>
      <div className="section-heading collection-items-heading"><div><p className="eyebrow">Published resources</p><h2>In this collection</h2></div><span>{collection.files.length} items</span></div>
      {collection.files.length ? <div className="public-grid">{collection.files.map((file) => <PublicFileCard file={file} key={file.slug} />)}</div> : <EmptyState title="No public resources in this collection" text="This collection currently has no available public files." />}
    </section>
  );
}
