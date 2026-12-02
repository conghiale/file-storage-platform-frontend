import { PublicPages } from "@/components/public-pages";
import { PublicShell } from "@/components/public-shell";

export default function Home() {
  return <PublicShell><PublicPages segments={[]} /></PublicShell>;
}
