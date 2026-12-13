import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

import ImageButton from "../../components/ImageButton";
import RulesVideo from "../../components/RulesVideo";

export const metadata: Metadata = {
  title: "Règles du jeu et FAQ",
  description:
    "Comment jouer à Rituels, le jeu de cartes en ligne pour 2 à 4 joueurs : symboles, couleurs, pouvoirs, remélange, exemple de tour commenté et questions fréquentes.",
  alternates: { canonical: "/regles" },
};

const SYMBOLS = [
  { file: "cercle", label: "Cercle" },
  { file: "croix", label: "Croix" },
  { file: "vague", label: "Vague" },
  { file: "carre", label: "Carré" },
  { file: "etoile", label: "Étoile" },
];

const FAQ: { question: string; answer: string }[] = [
  {
    question: "Faut-il créer un compte ou installer quelque chose ?",
    answer:
      "Non. Choisis un pseudo, crée un salon et partage le lien d'invitation. Le jeu tourne dans le navigateur, sur ordinateur comme sur mobile (en mode paysage).",
  },
  {
    question: "Le jeu est-il gratuit ?",
    answer: "Oui, entièrement, sans publicité.",
  },
  {
    question: "Combien de joueurs faut-il ?",
    answer: "De 2 à 4. Il n'y a pas de mode solo.",
  },
  {
    question: "Comment inviter mes amis ?",
    answer:
      "Dans le salon, le bouton de copie te donne le lien d'invitation. Tes amis l'ouvrent et rejoignent directement la partie.",
  },
  {
    question: "Les règles sont-elles toujours les mêmes ?",
    answer:
      "Non. Les valeurs des symboles et les pouvoirs des couleurs sont tirés au hasard à chaque nouvelle partie. Ce que tu as appris la partie précédente ne sert plus.",
  },
  {
    question: "Pourquoi j'ai marqué 0 alors que mon symbole vaut des points ?",
    answer:
      "Le joueur avant toi a sans doute posé une carte dont la couleur est « Gel » (ou une « Répétition » d'un gel).",
  },
  {
    question: "Quand vaut-il mieux remélanger sa main ?",
    answer:
      "Quand tes 3 cartes te semblent toutes mauvaises, ou pour casser un gel qui avantagerait le joueur suivant. Mais tu passes ton tour sans marquer.",
  },
  {
    question:
      "Que se passe-t-il si je recharge la page ou perds la connexion ?",
    answer:
      "Tu retrouves ta place dans la partie en revenant sur le même lien, avec le même navigateur.",
  },
  {
    question: "D'où vient l'idée du jeu ?",
    answer:
      "D'une expérience du psychologue B. F. Skinner sur la « superstition » des pigeons. L'histoire complète sera sur la page À propos.",
  },
];

const P = ({ children }: { children: ReactNode }) => (
  <p className="text-2xl leading-relaxed text-white/90">{children}</p>
);

const List = ({
  ordered,
  children,
}: {
  ordered?: boolean;
  children: ReactNode;
}) => {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`ml-6 flex flex-col gap-2 text-2xl leading-relaxed text-white/90 ${ordered ? "list-decimal" : "list-disc"}`}
    >
      {children}
    </Tag>
  );
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className="flex flex-col gap-6">
    <h2>{title}</h2>
    {children}
  </section>
);

const Separator = () => <hr className="my-16 w-full border-white/10" />;

export default function ReglesPage() {
  return (
    <main className="min-h-screen bg-[#191918] px-4 py-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-16">
        <Link
          href="/"
          className="group flex items-center gap-2 text-2xl text-white transition-colors hover:text-gray-300"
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

        <header className="flex flex-col items-center gap-8 text-center">
          <h1 className="text-4xl text-white lg:text-7xl">
            Règles du jeu Rituels
          </h1>
          <P>
            Rituels se joue à 2, 3 ou 4 joueurs, gratuitement, dans le
            navigateur. Une partie dure une dizaine de minutes. La particularité
            : au début de chaque partie, les règles de score sont tirées au
            hasard et personne ne les connaît. Il faut les deviner en jouant.
          </P>
        </header>

        <RulesVideo className="w-full" />

        <Section title="Le but du jeu">
          <P>
            Être le premier à atteindre le <strong>quota de graines</strong>. Le
            créateur du salon le règle avant la partie, entre 5 et 30 graines
            (15 par défaut).
          </P>
        </Section>

        <Section title="Les cartes">
          <P>
            Chaque joueur a toujours <strong>3 cartes</strong> en main. Une
            carte combine :
          </P>
          <List>
            <li>
              <strong>un symbole</strong> parmi cinq : cercle, croix, vague,
              carré, étoile ;
            </li>
            <li>
              <strong>une couleur</strong> parmi cinq : rouge, bleu, vert,
              jaune, rose.
            </li>
          </List>
          <ul className="flex flex-wrap justify-center gap-8 py-4">
            {SYMBOLS.map(({ file, label }) => (
              <li key={file} className="flex flex-col items-center gap-2">
                <Image
                  src={`/assets/${file}.png`}
                  alt=""
                  width={64}
                  height={64}
                  className="h-16 w-16 object-contain"
                />
                <span className="text-xl">{label}</span>
              </li>
            ))}
          </ul>

          <h3>Ce que valent les symboles</h3>
          <P>
            Les cinq symboles se partagent les valeurs{" "}
            <strong>3, 2, 1, 0 et -1</strong>, une valeur chacun. Un symbole
            peut donc rapporter des graines… ou en faire perdre.
          </P>

          <h3>Ce que font les couleurs</h3>
          <P>Les cinq couleurs se partagent quatre pouvoirs :</P>
          <List>
            <li>
              <strong>Inversion</strong> : la valeur de la carte change de
              signe. Un symbole à 2 rapporte -2, un symbole à -1 rapporte +1.
            </li>
            <li>
              <strong>Gel</strong> : le joueur suivant ne gagne ni ne perd rien,
              quelle que soit la carte qu&apos;il pose.
            </li>
            <li>
              <strong>Répétition</strong> : la carte reprend le pouvoir de la
              carte jouée juste avant. Après un gel, elle gèle à son tour le
              joueur suivant.
            </li>
            <li>
              <strong>Neutre</strong> : aucun effet. Deux couleurs sur cinq sont
              neutres.
            </li>
          </List>
        </Section>

        <Section title="Déroulement d'un tour">
          <P>
            L&apos;ordre des joueurs est tiré au hasard. À ton tour, tu choisis
            :
          </P>
          <List ordered>
            <li>
              <strong>Jouer une carte</strong> : tu marques la valeur de son
              symbole, modifiée par les pouvoirs en jeu, puis tu reçois une
              nouvelle carte.
            </li>
            <li>
              <strong>Remélanger ta main</strong> : tes 3 cartes sont remplacées
              par 3 nouvelles. Tu ne marques rien ce tour-ci, et le pouvoir en
              cours s&apos;arrête : un gel ne touchera pas le joueur suivant.
              Les autres joueurs voient que tu as remélangé, pas tes nouvelles
              cartes.
            </li>
          </List>
        </Section>

        <Section title="Exemple de tour commenté">
          <P>
            <em>
              (Les valeurs sont un exemple : elles changent à chaque partie.)
            </em>
          </P>
          <P>
            Imaginons que l&apos;étoile vaille 3, que le rouge soit « Gel » et
            le bleu « Inversion ».
          </P>
          <List>
            <li>
              Léa pose une <strong>étoile rouge</strong> : elle marque 3
              graines. Le rouge gèle le joueur suivant.
            </li>
            <li>
              Sam pose une <strong>étoile bleue</strong> : normalement -3, mais
              il est gelé, donc 0.
            </li>
            <li>
              Léa pose une <strong>étoile bleue</strong> : -3 graines.
            </li>
          </List>
          <P>
            En regardant les scores, les autres joueurs peuvent déjà soupçonner
            que l&apos;étoile rapporte beaucoup et que le bleu est risqué.
          </P>
        </Section>

        <Section title="Comment déduire les règles">
          <List>
            <li>
              Observe le score des autres après chaque carte : c&apos;est ta
              principale source d&apos;information.
            </li>
            <li>
              L&apos;<strong>historique</strong> liste toutes les cartes jouées
              et les points marqués.
            </li>
            <li>
              Le <strong>bloc-notes</strong> te permet de noter tes hypothèses
              sur chaque symbole et chaque couleur. Il est conservé si tu
              recharges la page.
            </li>
            <li>À la fin de la partie, les vraies règles sont révélées.</li>
          </List>
        </Section>

        <Section title="Fin de la partie">
          <P>
            Le premier joueur dont le score atteint ou dépasse le quota gagne la
            partie.
          </P>
        </Section>

        <div className="flex justify-center">
          <ImageButton
            variant="long"
            href="/"
            className="font-sweet-and-salty rounded-3xl px-12 py-4"
          >
            Jouer
          </ImageButton>
        </div>

        <Separator />

        <Section title="Questions fréquentes">
          {FAQ.map(({ question, answer }) => (
            <article key={question} className="flex flex-col gap-2">
              <h3>{question}</h3>
              <P>{answer}</P>
            </article>
          ))}
        </Section>
      </div>
    </main>
  );
}
