import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import { Separator } from "../../components/Prose";
import CharteSection from "../../components/legal/CharteSection";
import EditorSection from "../../components/legal/EditorSection";
import PrivacySection from "../../components/legal/PrivacySection";
import CreditsSection from "../../components/legal/CreditsSection";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité",
  description:
    "Mentions légales, politique de confidentialité, charte de bonne conduite et crédits de Rituels, jeu de cartes en ligne pour 2 à 4 joueurs.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <PageShell>
      <h1 className="mb-16 text-center text-4xl text-white lg:text-7xl">
        Mentions légales et confidentialité
      </h1>
      <CharteSection />
      <Separator />
      <EditorSection />
      <Separator />
      <PrivacySection />
      <Separator />
      <CreditsSection />
    </PageShell>
  );
}
