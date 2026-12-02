import { AppShell } from "@/components/app-shell";

export const instant = false;

async function AdminPage({ segments }: { segments: string[] }) {
  const name = segments.join(" ").replace(/\b\w/g, (character) => character.toUpperCase()) || "Dashboard";
  return (
    <div className="admin-page">
      <div className="page-heading"><div><p className="eyebrow">System Administration</p><h1>Admin {name}</h1></div></div>
      <section className="settings-card">
        <h2>{name === "Dashboard" ? "Platform overview" : name}</h2>
        <p>{name === "Users" ? "Review account lifecycle and account status." : name === "Settings" ? "Configure approved platform settings." : name === "Audit Logs" ? "Protected security and administrative events." : "Active accounts, storage and system health summaries."}</p>
      </section>
    </div>
  );
}

export default async function AdminRoute({ params }: { params: Promise<{ segments?: string[] }> }) {
  const { segments = [] } = await params;
  return <AppShell><AdminPage segments={segments} /></AppShell>;
}
