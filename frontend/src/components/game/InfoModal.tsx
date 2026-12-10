"use client";

// Import des modules
import Image from "next/image";
import { motion } from "framer-motion";

// Les repères de l'écran de partie, expliqués en quelques phrases chacun
const FEATURES: { icon: string | null; title: string; text: string }[] = [
  {
    icon: null,
    title: "Quota",
    text: "Le quota, affiché en haut à droite, est le nombre de graines à atteindre. Le joueur dont le score atteint ou dépasse le quota en premier remporte la partie.",
  },
  {
    icon: null,
    title: "Jouer une carte",
    text: "Sur ordinateur, cliquez sur une carte pour la jouer. Sur mobile, appuyez une première fois sur une carte pour voir vos hypothèses, puis une seconde fois pour la jouer.",
  },
  {
    icon: null,
    title: "Historique",
    text: "L'historique recense toutes les cartes qui ont été jouées et les graines gagnées ou perdues. Il sert aussi de messagerie pour discuter avec les autres joueurs. Sur mobile, appuyez dessus pour l'agrandir.",
  },
  {
    icon: "/assets/edit.png",
    title: "Bloc-notes",
    text: "Le bloc-notes vous permet de noter vos hypothèses sur la valeur de chaque symbole et le pouvoir de chaque couleur. Vos hypothèses s'affichent ensuite sur vos cartes.",
  },
  {
    icon: "/assets/shuffle.png",
    title: "Remélanger",
    text: "Le bouton à côté de votre score remplace vos 3 cartes par 3 nouvelles. Vous passez alors votre tour sans gagner de graines, et le pouvoir en cours, comme le gel, ne s'applique pas au joueur suivant.",
  },
];

export default function InfoModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 z-40 h-full w-full bg-black/80"
      onClick={() => onClose()}
    >
      <div
        className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-11/12 max-w-5xl -translate-x-1/2 -translate-y-1/2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex max-h-[90vh] w-full flex-col gap-6 overflow-y-auto rounded-lg bg-black p-6 text-white shadow-lg [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-400 [&::-webkit-scrollbar-track]:bg-transparent">
          <div className="close absolute top-4 right-4 h-8 w-8">
            <button onClick={() => onClose()}>
              <Image
                src="/assets/close.png"
                alt="Fermer"
                width={32}
                height={32}
                className="h-4 w-4 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 lg:h-8 lg:w-8"
              />
            </button>
          </div>
          <h2 className="text-center text-4xl">Aide</h2>
          {FEATURES.map(({ icon, title, text }) => (
            <div key={title} className="flex items-start gap-4">
              {/* Icône du bouton correspondant quand il en existe un, sinon un espace de même taille */}
              {icon ? (
                <Image
                  src={icon}
                  alt=""
                  width={64}
                  height={64}
                  className="h-10 w-10 shrink-0 object-contain lg:h-14 lg:w-14"
                />
              ) : (
                <div className="h-10 w-10 shrink-0 lg:h-14 lg:w-14" />
              )}
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl lg:text-3xl">{title}</h3>
                <p className="text-lg lg:text-xl">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
