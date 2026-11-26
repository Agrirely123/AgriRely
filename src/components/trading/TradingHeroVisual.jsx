"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const FLOAT_CARDS = [
  {
    id: "origination",
    title: "Origination & Processing",
    subtitle: "Farm-to-Port Integration",
    position: "left-3 top-3 sm:left-4 sm:top-4",
    delay: 0,
    icon: "sprout",
  },
  {
    id: "model",
    title: "Three-Pronged Model",
    subtitle: "Deep Market Penetration",
    position: "bottom-3 left-3 sm:bottom-4 sm:left-4",
    delay: 0.8,
    icon: "nodes",
  },
  {
    id: "reach",
    title: "Multi-Continent Reach",
    subtitle: "Surplus to Demand Flow",
    position: "bottom-3 right-3 sm:bottom-4 sm:right-4",
    delay: 1.6,
    icon: "pulse",
  },
];

function CardIcon({ type }) {
  if (type === "pulse") {
    return (
      <span className="relative mt-0.5 flex h-2.5 w-2.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_3px_rgba(139,200,58,0.2)]" />
      </span>
    );
  }

  if (type === "nodes") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
        aria-hidden
      >
        <circle cx="4" cy="10" r="2" fill="currentColor" />
        <circle cx="16" cy="4" r="2" fill="currentColor" />
        <circle cx="16" cy="16" r="2" fill="currentColor" />
        <path
          d="M6 10h7.5M6 10L14 5M6 10l8 5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
      aria-hidden
    >
      <path
        d="M10 2.5c.4 2.2 1.6 3.6 3.5 4.5-1.9.9-3.1 2.3-3.5 4.5-.4-2.2-1.6-3.6-3.5-4.5C8.4 6.1 9.6 4.7 10 2.5Z"
        fill="currentColor"
      />
      <path
        d="M10 11.5v6M7.5 15.5h5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function TradingHeroVisual({
  imageSrc = "/images/trading/trading.jpg",
}) {
  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/80 shadow-xl">
        <Image
          src={imageSrc}
          alt="Agricultural warehouse and logistics hub for global commodity trading"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(165deg,rgba(26,63,115,0.12)_0%,transparent_42%,rgba(26,63,115,0.28)_100%)]"
          aria-hidden
        />
      </div>

      {FLOAT_CARDS.map((card) => (
        <motion.div
          key={card.id}
          className={`pointer-events-none absolute z-10 max-w-[11.5rem] sm:max-w-[13rem] ${card.position}`}
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: card.delay,
          }}
        >
          <div className="rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md sm:px-4">
            <div className="flex items-start gap-2.5">
              <CardIcon type={card.icon} />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold leading-snug tracking-tight text-brand-deep sm:text-xs">
                  {card.title}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-muted sm:text-[11px]">
                  {card.subtitle}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
