"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const PILLS = [
  {
    id: "storage",
    title: "Controlled Storage",
    subtitle: "Silos & Cold Chain",
    position: "left-3 top-3 sm:left-4 sm:top-4",
    delay: 0,
    icon: "warehouse",
  },
  {
    id: "freight",
    title: "Multi-Modal Freight",
    subtitle: "Road • Rail • Ocean • Air",
    position: "bottom-3 right-3 sm:bottom-4 sm:right-4",
    delay: 0.8,
    icon: "ship",
  },
  {
    id: "quality",
    title: "Preserved Quality",
    subtitle: "Minimal Post-Harvest Loss",
    position: "bottom-3 left-3 sm:bottom-4 sm:left-4",
    delay: 1.6,
    icon: "pulse",
  },
];

function PillIcon({ type }) {
  if (type === "pulse") {
    return (
      <span className="relative mt-0.5 flex h-2 w-2 shrink-0 sm:h-2.5 sm:w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-55" />
        <span className="relative inline-flex h-full w-full rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.2)]" />
      </span>
    );
  }

  if (type === "ship") {
    return (
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand sm:h-4 sm:w-4"
        aria-hidden
      >
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M10 3.5v13M3.5 10h13"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M5.2 6.2c1.4 1 3 1.5 4.8 1.5s3.4-.5 4.8-1.5M5.2 13.8c1.4-1 3-1.5 4.8-1.5s3.4.5 4.8 1.5"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand sm:h-4 sm:w-4"
      aria-hidden
    >
      <path
        d="M3.5 16.5V7.5L10 3.5l6.5 4v9"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M7 16.5v-5h6v5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="8.2" cy="7.4" r="1.1" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export default function StorageDistributionVisual({
  imageSrc = "/images/trading/storage-distribution.jpg",
  focus = null,
}) {
  const imageAnimate =
    focus === "storage"
      ? { scale: 1.06, x: "2%" }
      : focus === "distribution"
        ? { scale: 1.06, x: "-2%" }
        : { scale: [1, 1.03, 1], x: "0%" };

  const imageTransition =
    focus === null
      ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
      : { duration: 0.65, ease: [0.22, 1, 0.36, 1] };

  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/90 shadow-xl sm:aspect-[2.2/1] lg:aspect-[2.4/1] lg:max-h-[17rem]">
        <motion.div
          className="absolute inset-0 origin-center"
          animate={imageAnimate}
          transition={imageTransition}
        >
          <Image
            src={imageSrc}
            alt="Agricultural warehouse, silos, and trucks ready for storage and distribution"
            fill
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="object-cover object-center"
            priority
          />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(26,63,115,0.1)_0%,transparent_48%,rgba(26,63,115,0.28)_100%)]"
          aria-hidden
        />

        {PILLS.map((pill) => (
          <motion.div
            key={pill.id}
            className={`pointer-events-none absolute z-10 max-w-[10.25rem] sm:max-w-[12rem] ${pill.position}`}
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: pill.delay,
            }}
          >
            <div className="rounded-xl border border-slate-200/80 bg-white/90 px-3 py-1.5 text-slate-800 shadow-md backdrop-blur-md sm:px-3.5 sm:py-2">
              <div className="flex items-start gap-2 sm:gap-2.5">
                <PillIcon type={pill.icon} />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold leading-snug tracking-tight text-brand-deep sm:text-xs">
                    {pill.title}
                  </p>
                  <p className="mt-0.5 text-[9px] leading-snug text-slate-500 sm:text-[11px]">
                    {pill.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
