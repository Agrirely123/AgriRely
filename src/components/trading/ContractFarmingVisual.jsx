"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const BADGES = [
  {
    id: "inputs",
    title: "Quality Inputs",
    subtitle: "Certified Seeds & Nutrition",
    position: "left-3 top-3 sm:left-4 sm:top-4",
    delay: 0,
    icon: "sprout",
  },
  {
    id: "agronomy",
    title: "Agronomic Support",
    subtitle: "On-Field Technical Guidance",
    position: "right-3 top-[38%] sm:right-4 sm:top-[40%]",
    delay: 0.9,
    icon: "clipboard",
  },
  {
    id: "offtake",
    title: "Assured Offtake",
    subtitle: "Direct Processor Linkage",
    position: "bottom-3 left-3 sm:bottom-4 sm:left-4",
    delay: 1.8,
    icon: "pulse",
  },
];

function BadgeIcon({ type }) {
  if (type === "pulse") {
    return (
      <span className="relative mt-0.5 flex h-2.5 w-2.5 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-55" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.22)]" />
      </span>
    );
  }

  if (type === "clipboard") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
        aria-hidden
      >
        <rect
          x="5"
          y="3.5"
          width="10"
          height="13"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M7.5 2.5h5v2h-5v-2Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 9h5M7.5 12h3.5"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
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

export default function ContractFarmingVisual({
  imageSrc = "/images/trading/contract-farming.jpg",
}) {
  return (
    <div className="relative w-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={imageSrc}
            alt="Farmers and agronomists working together in a contract farming field"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-center"
          />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0A1D37]/70 via-transparent to-transparent"
          aria-hidden
        />
      </div>

      {BADGES.map((badge) => (
        <motion.div
          key={badge.id}
          className={`pointer-events-none absolute z-10 max-w-[11.25rem] sm:max-w-[12.75rem] ${badge.position}`}
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 4.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: badge.delay,
          }}
        >
          <div className="rounded-xl border border-emerald-400/25 bg-[#09192F]/85 px-3.5 py-2 text-white shadow-xl backdrop-blur-md">
            <div className="flex items-start gap-2.5">
              <BadgeIcon type={badge.icon} />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold leading-snug tracking-tight sm:text-xs">
                  {badge.title}
                </p>
                <p className="mt-0.5 text-[10px] leading-snug text-white/65 sm:text-[11px]">
                  {badge.subtitle}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
