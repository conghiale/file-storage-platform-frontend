import { WorkspacePage } from "@/components/workspace-page";
import { AppShell } from "@/components/app-shell";

export const instant = false;

export default async function WorkspaceRoute({
  params,
  searchParams,
}: {
  params: Promise<{ segments?: string[] }>;
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { segments = [] } = await params;
  const { q = "" } = await searchParams;
  const query = Array.isArray(q) ? q[0] ?? "" : q;
  return <AppShell><WorkspacePage segments={segments} query={query} /></AppShell>;
}
