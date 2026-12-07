import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Legal notice", alternates: { canonical: "/legal" } };

// Mentions légales (éditeur, hébergeur, contact) à compléter avant la mise en ligne publique.
export default function Legal() {
  return (
    <SimplePage title="Legal notice">
      <p>The legal notice for this website is being finalized and will be published here shortly.</p>
    </SimplePage>
  );
}
