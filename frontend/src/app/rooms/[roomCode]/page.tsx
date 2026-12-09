import type { Metadata } from "next";
import { notFound } from "next/navigation";

import GameApp from "../../GameApp";
import { normalizeRoomCode } from "../../../utils/roomCode";

// Lien d'invitation : rituels.xiao-web.com/rooms/ABC234 ouvre directement le lobby.
// C'est la même appli que l'accueil : rester sur un seul composant client garde
// la connexion Socket.io ouverte quand on passe de l'accueil au lobby puis au jeu.

const TITLE = "Rejoins ma partie";
const DESCRIPTION =
  "On t'invite à une partie de Rituels, jeu de cartes en ligne pour 2 à 4 joueurs : rejoins le salon en un clic, sans compte.";

// Les salons sont éphémères : ces pages ne doivent pas être indexées.
// Titre et description servent à l'aperçu du lien (WhatsApp, Discord...).
// Ces clés remplacent celles du layout : sans canonical: null, toutes les
// salles déclareraient "/" comme page canonique.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Rituels",
    title: `${TITLE} | Rituels`,
    description: DESCRIPTION,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Rituels - Jeu de cartes expérimental",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Rituels`,
    description: DESCRIPTION,
    images: ["/opengraph-image.png"],
  },
};

export default async function RoomPage({
  params,
}: {
  params: Promise<{ roomCode: string }>;
}) {
  const { roomCode } = await params;
  const code = normalizeRoomCode(roomCode);
  if (!code) notFound();

  return <GameApp initialRoomCode={code} />;
}
