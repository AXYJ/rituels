import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

import Footer from "./Footer";

// Layout of the text pages (/regles, /a-propos, /mentions-legales): RX100 text, back link, shared footer
export default function PageShell({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <>
      <main className="font-rx100 min-h-screen bg-[#191918] py-16">
        {/* RX100 (Indian Type Foundry) served by Fontshare, as its license requires: only the text pages load it */}
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=rx-100@400&display=swap"
          precedence="default"
        />
        <div className={`mx-auto w-8/10 max-w-5xl lg:w-1/2 ${className}`}>
          <Link
            href="/"
            className="group mb-8 flex items-center gap-2 text-2xl text-white transition-colors hover:text-gray-300"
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
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
