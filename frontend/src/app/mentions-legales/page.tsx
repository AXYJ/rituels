import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import ImageButton from "../../components/ImageButton";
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

const Separator = () => <hr className="my-16 w-full border-white/10" />;

export default function MentionsLegalesPage() {
  return (
    <main className="font-rx100 min-h-screen bg-[#191918] px-4 py-16">
      {/* RX100 (Indian Type Foundry) served by Fontshare, as its license requires: only this page loads it */}
      <link
        rel="stylesheet"
        href="https://api.fontshare.com/v2/css?f[]=rx-100@400&display=swap"
        precedence="default"
      />
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="group mb-8 flex items-center gap-2 text-white transition-colors hover:text-gray-300"
        >
          <Image
            src="/assets/arrow-down.png"
            alt=""
            width={24}
            height={12}
            className="rotate-90 transition-transform group-hover:-translate-x-1"
          />
          <span>Retour à l&apos;accueil</span>
        </Link>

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

        <div className="mt-16 flex justify-center">
          <ImageButton
            variant="long"
            href="/"
            className="font-sweet-and-salty rounded-3xl px-12 py-4"
          >
            Retour à l&apos;accueil
          </ImageButton>
        </div>
      </div>
    </main>
  );
}
