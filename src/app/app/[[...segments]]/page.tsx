import { WorkspacePage } from "@/components/workspace-page";
import { AppShell } from "@/components/app-shell";

export const instant = false;

export default async function WorkspaceRoute({
  params,
}: {
  params: Promise<{ segments?: string[] }>;
}) {
  const { segments = [] } = await params;
  return <AppShell><WorkspacePage segments={segments} /></AppShell>;
}
