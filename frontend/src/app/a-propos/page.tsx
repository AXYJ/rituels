import type { Metadata } from "next";

import PageShell from "../../components/PageShell";
import { P, Section, PageTitle } from "../../components/Prose";

export const metadata: Metadata = {
  title: "À propos : Skinner, les pigeons et l'univers du jeu",
  description:
    "D'où vient Rituels : l'expérience de B. F. Skinner sur la « superstition » des pigeons (1948), les cartes de Zener, et comment le jeu transforme ces idées en jeu de cartes de déduction.",
  alternates: { canonical: "/a-propos" },
};

export default function AProposPage() {
  return (
    <PageShell className="flex flex-col gap-16">
      <PageTitle title="L'univers de Rituels">
        <P>
          Rituels est né d&apos;une expérience de psychologie de 1948. Des
          pigeons, des graines distribuées au hasard, et des comportements
          étranges qui ressemblent beaucoup aux nôtres.
        </P>
      </PageTitle>

      <Section title="Skinner et la superstition du pigeon">
        <P>
          Burrhus Frederic Skinner (1904-1990) est un psychologue américain,
          figure du béhaviorisme. Il a étudié le{" "}
          <strong>conditionnement opérant</strong> : un comportement suivi
          d&apos;une récompense a tendance à se répéter. Pour ses expériences,
          il a conçu une cage équipée d&apos;un distributeur de nourriture,
          qu&apos;on appelle aujourd&apos;hui la « boîte de Skinner ».
        </P>
        <P>
          En 1948, il publie un article au titre surprenant : «{" "}
          <em>&apos;Superstition&apos; in the Pigeon</em> ». Le principe est
          simple : des pigeons affamés reçoivent un peu de grain toutes les 15
          secondes, <strong>quoi qu&apos;ils fassent</strong>. La récompense ne
          dépend d&apos;aucune action.
        </P>
        <P>
          Chaque pigeon faisait quelque chose au moment où le grain est tombé.
          Il a répété ce geste, le grain est retombé, et le lien s&apos;est
          renforcé. Le pigeon « croit » que son rituel fait venir la nourriture.
        </P>
      </Section>

      <Section title="Les cartes de Zener">
        <P>
          Les cinq symboles du jeu (cercle, croix, vague, carré, étoile) ne sont
          pas choisis au hasard. Ce sont ceux des{" "}
          <strong>cartes de Zener</strong>, créées dans les années 1930 par le
          psychologue Karl Zener pour les recherches de J. B. Rhine sur la
          perception extrasensorielle. Les sujets devaient deviner le symbole
          d&apos;une carte cachée.
        </P>
        <P>
          Deviner une logique invisible à partir de quelques indices :
          c&apos;est exactement ce que Rituels demande à ses joueurs.
        </P>
      </Section>

      <Section title="Le laboratoire de Rituels">
        <P>
          L&apos;univers du jeu part d&apos;une idée : le monde a retenu les
          travaux de Skinner, mais a oublié ses pigeons. Et si, quelque part,
          l&apos;expérience ne s&apos;était jamais arrêtée ?
        </P>
        <P>
          Dans Rituels, ce sont les joueurs qui deviennent les sujets
          d&apos;expérience. Les graines sont la récompense. Les règles qui les
          distribuent sont tirées au hasard à chaque partie et personne ne les
          connaît. Chaque joueur observe, fait des hypothèses… et développe
          parfois ses propres rituels, persuadé qu&apos;une couleur porte chance
          alors qu&apos;elle n&apos;y est pour rien.
        </P>
        <P>
          La différence avec les pigeons : ici, une vraie logique existe. Les
          plus observateurs finissent par la trouver.
        </P>
      </Section>

    </PageShell>
  );
}
