import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

// Contenu à rédiger et à valider avant la sortie publique.
export default function Privacy() {
  return (
    <SimplePage title="Privacy">
      <p>Our privacy policy is being finalized and will be published here before the first public release of YOYO DISPLAY.</p>
    </SimplePage>
  );
}
