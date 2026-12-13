"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// YouTube rules video, loaded only on click (thumbnail first, no third-party request until then)
export default function RulesVideo({
  className = "w-8/10 max-w-5xl lg:w-1/2",
}: {
  className?: string;
}) {
  const [playVideo, setPlayVideo] = useState(false);

  if (playVideo) {
    return (
      <iframe
        src="https://www.youtube-nocookie.com/embed/Cb2AY2S5HGs?autoplay=1"
        className={`aspect-video rounded-2xl border border-white/10 shadow-2xl ${className}`}
        title="Rituels - Explication des règles"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlayVideo(true)}
      aria-label="Lire la vidéo d'explication des règles"
      className={`relative aspect-video cursor-pointer overflow-hidden border border-white/40 ${className}`}
    >
      <Image
        src="/assets/video_preview.png"
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 80vw, 50vw"
        fetchPriority="high"
        priority
      />
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black text-white shadow-lg md:h-20 md:w-20"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="ml-1 h-8 w-8 md:h-10 md:w-10"
          >
            <path
              fillRule="evenodd"
              d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z"
              clipRule="evenodd"
            />
          </svg>
        </motion.div>
      </div>
    </button>
  );
}
