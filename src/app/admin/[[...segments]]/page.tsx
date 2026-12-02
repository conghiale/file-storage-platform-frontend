import { AppShell } from "@/components/app-shell";
import { AdminPages } from "@/components/admin-pages";

export const instant = false;

export default async function AdminRoute({ params }: { params: Promise<{ segments?: string[] }> }) {
  const { segments = [] } = await params;
  return <AppShell><AdminPages segments={segments} /></AppShell>;
}
