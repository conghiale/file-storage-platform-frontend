import { Skeleton } from "@/components/ui";

export default function ExploreLoading() {
  return (
    <main className="public-loading" role="status" aria-label="Loading public discovery" aria-busy="true">
      <section className="loading-hero">
        <Skeleton className="skeleton-eyebrow" />
        <Skeleton className="skeleton-title" />
        <Skeleton className="skeleton-copy" />
        <Skeleton className="skeleton-search" />
      </section>
      <section className="public-section">
        <Skeleton className="skeleton-section-heading" />
        <div className="public-grid">{Array.from({ length: 4 }, (_, index) => <Skeleton className="skeleton-card" key={index} />)}</div>
      </section>
    </main>
  );
}
