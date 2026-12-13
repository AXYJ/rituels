import Link from "next/link";

import ImageButton from "./ImageButton";

const LINKS = [
  { label: "Règles du jeu", href: "/regles" },
  { label: "À propos", href: "/a-propos" },
  { label: "Mentions légales et confidentialité", href: "/mentions-legales" },
  { label: "Crédits", href: "/mentions-legales#credits" },
];

// Shared footer (home and text pages)
export default function Footer() {
  return (
    <footer className="bg-[#191918] pb-8 text-center text-white">
      <div className="flex flex-col items-center justify-center gap-4">
        <ImageButton
          variant="short"
          href="/#launch-btn"
          className="mb-28 flex w-80 items-center justify-center rounded-3xl px-12 py-4"
        >
          Lancer une partie
        </ImageButton>

        <div className="flex flex-wrap justify-center gap-x-16 gap-y-4">
          {LINKS.map(({ label, href }) => (
            <Link key={href} href={href} className="text-3xl hover:underline">
              {label}
            </Link>
          ))}
        </div>

        <p>© Rituels 2026</p>
      </div>
    </footer>
  );
}
