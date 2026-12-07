import type { Metadata } from "next";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = { title: "Confidentialité", alternates: { canonical: "/privacy" } };

// Contenu à rédiger et à valider avant la sortie publique.
export default function Privacy() {
  return (
    <SimplePage title="Confidentialité">
      <p>Notre politique de confidentialité est en cours de finalisation. Elle sera publiée ici avant la première version publique de YOYO DISPLAY.</p>
    </SimplePage>
  );
}
