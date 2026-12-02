import { PublicPages } from "@/components/public-pages";
import { PublicShell } from "@/components/public-shell";

export const instant = false;

export default async function ExploreRoute({
  params,
}: {
  params: Promise<{ segments?: string[] }>;
}) {
  const { segments = [] } = await params;
  return <PublicShell><PublicPages segments={segments} /></PublicShell>;
}
