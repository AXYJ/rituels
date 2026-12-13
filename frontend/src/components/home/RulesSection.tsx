"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import Reveal from "./Reveal";
import RulesVideo from "../RulesVideo";
import { RULES_SUMMARY } from "../../content/rulesText";

const MotionImage = motion(Image);

export default function RulesSection() {
  return (
    <section className="min-h-[70dvh] bg-[#191918] pb-48" id="rules">
      <div className="relative flex flex-col items-center justify-center gap-8">
        <h2>Protocole de jeu (règles)</h2>
        <RulesVideo />
        <div className="flex w-8/10 max-w-5xl flex-col gap-4 text-white lg:w-1/2">
          {RULES_SUMMARY.map((text) => (
            <Reveal key={text} className="overflow-hidden">
              {text}
            </Reveal>
          ))}
          <Link
            href="/regles"
            className="self-start text-3xl underline transition-colors hover:text-gray-300"
          >
            Règles détaillées
          </Link>
        </div>
        <MotionImage
          initial={{ opacity: 0, rotate: -45 }}
          whileInView={{ opacity: 1, rotate: 15 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            type: "spring",
            bounce: 0.6,
            delay: 0.5,
            repeat: 0,
          }}
          className="pointer-events-none absolute bottom-1/4 -left-40 z-0 hidden w-48 origin-bottom rotate-45 overflow-hidden select-none lg:block"
          src="/assets/pigeon.png"
          alt=""
          width={517}
          height={517}
          sizes="(min-width: 1024px) 192px, 0px"
        />
      </div>
    </section>
  );
}
