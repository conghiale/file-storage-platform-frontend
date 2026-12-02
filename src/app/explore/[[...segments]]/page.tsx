import { PublicPages } from "@/components/public-pages";
import { PublicShell } from "@/components/public-shell";

export const instant = false;

export default async function ExploreRoute({
  params,
  searchParams,
}: {
  params: Promise<{ segments?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const [{ segments = [] }, resolvedSearchParams] = await Promise.all([params, searchParams]);
  const getFirstValue = (value: string | string[] | undefined) =>
    Array.isArray(value) ? value[0] : value;

  return (
    <PublicShell>
      <PublicPages
        segments={segments}
        query={getFirstValue(resolvedSearchParams.q) ?? ""}
        type={getFirstValue(resolvedSearchParams.type) ?? "All"}
        sort={getFirstValue(resolvedSearchParams.sort) ?? "recent"}
      />
    </PublicShell>
  );
}
