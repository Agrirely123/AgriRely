"use client";

import { motion } from "framer-motion";

const PILLARS = [
  { id: 0, label: "Prod", title: "Production & Tech", accent: "#34d399" },
  { id: 1, label: "Know", title: "Knowledge", accent: "#7dd3fc" },
  { id: 2, label: "Shield", title: "Risk Shield", accent: "#fbbf24" },
];

const CROPS = [
  { x: 118, base: 118, h: 36, delay: 0 },
  { x: 168, base: 118, h: 48, delay: 0.15 },
  { x: 218, base: 118, h: 42, delay: 0.3 },
  { x: 268, base: 118, h: 52, delay: 0.1 },
  { x: 318, base: 118, h: 38, delay: 0.25 },
  { x: 368, base: 118, h: 46, delay: 0.2 },
];

function CropField({ intensified }) {
  return (
    <g>
      {/* Soil bed */}
      <path
        d="M48 122 C120 116, 200 128, 280 118 C340 112, 400 120, 432 124 L432 142 L48 142 Z"
        fill="rgba(120, 80, 40, 0.28)"
      />
      <path
        d="M48 124 C140 118, 240 130, 432 122"
        fill="none"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="1"
      />

      {CROPS.map((crop) => (
        <g key={crop.x}>
          <motion.path
            d={`M${crop.x} ${crop.base} V${crop.base - crop.h}`}
            fill="none"
            stroke="#34d399"
            strokeWidth="1.6"
            strokeLinecap="round"
            animate={{
              opacity: intensified ? [0.55, 1, 0.55] : 0.7,
              pathLength: intensified ? [0.85, 1, 0.85] : 1,
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: crop.delay,
              ease: "easeInOut",
            }}
          />
          <motion.path
            d={`M${crop.x} ${crop.base - crop.h * 0.55} Q${crop.x - 10} ${crop.base - crop.h * 0.7} ${crop.x - 4} ${crop.base - crop.h * 0.9}`}
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="1.2"
            strokeLinecap="round"
            animate={{ opacity: intensified ? [0.4, 1, 0.4] : 0.65 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: crop.delay + 0.2,
            }}
          />
          <motion.path
            d={`M${crop.x} ${crop.base - crop.h * 0.55} Q${crop.x + 10} ${crop.base - crop.h * 0.7} ${crop.x + 4} ${crop.base - crop.h * 0.9}`}
            fill="none"
            stroke="#6ee7b7"
            strokeWidth="1.2"
            strokeLinecap="round"
            animate={{ opacity: intensified ? [0.4, 1, 0.4] : 0.65 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: crop.delay + 0.35,
            }}
          />
          <motion.circle
            cx={crop.x}
            cy={crop.base - crop.h - 3}
            r={2.2}
            fill="#e0e666"
            animate={{
              opacity: intensified ? [0.35, 1, 0.35] : 0.55,
              scale: intensified ? [0.85, 1.15, 0.85] : 1,
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: crop.delay,
            }}
          />
        </g>
      ))}
    </g>
  );
}

function ProductionLayer({ active }) {
  const drops = [
    { x: 150, delay: 0 },
    { x: 220, delay: 0.4 },
    { x: 290, delay: 0.8 },
    { x: 350, delay: 1.1 },
  ];

  return (
    <g opacity={active ? 1 : 0.28}>
      {/* Irrigation arc */}
      <path
        d="M90 48 H390"
        stroke={active ? "rgba(52,211,153,0.35)" : "rgba(255,255,255,0.12)"}
        strokeWidth="1.2"
        strokeDasharray="4 5"
      />
      {drops.map((d) => (
        <motion.g key={d.x}>
          <motion.circle
            cx={d.x}
            r={2.4}
            fill="#67e8f9"
            initial={{ cy: 52, opacity: 0 }}
            animate={{
              cy: [52, 118],
              opacity: active ? [0, 0.95, 0] : [0, 0.35, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: d.delay,
              ease: "easeIn",
            }}
          />
        </motion.g>
      ))}

      {/* Root-zone sensor rings */}
      {[168, 268, 348].map((cx, i) => (
        <g key={cx}>
          <motion.circle
            cx={cx}
            cy={128}
            r={10}
            fill="none"
            stroke="#34d399"
            strokeWidth="1.2"
            animate={{
              opacity: active ? [0.25, 0.85, 0.25] : 0.2,
              scale: active ? [0.85, 1.15, 0.85] : 1,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.35,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: `${cx}px 128px` }}
          />
          <circle
            cx={cx}
            cy={128}
            r={2.5}
            fill="#34d399"
            opacity={active ? 0.95 : 0.4}
          />
        </g>
      ))}
    </g>
  );
}

function KnowledgeLayer({ active }) {
  return (
    <g opacity={active ? 1 : 0.25}>
      {/* Mobile / agronomy node */}
      <motion.rect
        x="220"
        y="18"
        width="40"
        height="26"
        rx="6"
        fill="rgba(125,211,252,0.12)"
        stroke="#7dd3fc"
        strokeWidth="1.4"
        animate={{
          opacity: active ? [0.7, 1, 0.7] : 0.5,
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <rect x="232" y="24" width="16" height="10" rx="2" fill="#7dd3fc" opacity="0.85" />
      <circle cx="240" cy="40" r="1.4" fill="#e0e666" />

      {/* Radiating signal waves */}
      {[1, 2, 3].map((ring) => (
        <motion.path
          key={ring}
          d={`M${240 - 28 * ring} ${48 + 10 * ring} Q240 ${58 + 18 * ring} ${240 + 28 * ring} ${48 + 10 * ring}`}
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="1.2"
          strokeLinecap="round"
          animate={{
            opacity: active ? [0.15, 0.75, 0.15] : 0.15,
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            delay: ring * 0.25,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Field markers illuminated */}
      {[130, 190, 250, 310, 360].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={108}
          r={3}
          fill="#7dd3fc"
          animate={{
            opacity: active ? [0.2, 1, 0.2] : 0.2,
            scale: active ? [0.8, 1.25, 0.8] : 1,
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            delay: i * 0.18,
            ease: "easeInOut",
          }}
        />
      ))}
    </g>
  );
}

function ShieldLayer({ active }) {
  return (
    <g opacity={active ? 1 : 0.22}>
      <defs>
        <linearGradient id="shieldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity={active ? 0.45 : 0.15} />
          <stop offset="55%" stopColor="#34d399" stopOpacity={active ? 0.28 : 0.1} />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path
        d="M90 118 C90 58, 150 28, 240 28 C330 28, 390 58, 390 118"
        fill="url(#shieldGrad)"
        stroke={active ? "#e0e666" : "rgba(224,230,102,0.25)"}
        strokeWidth={active ? 1.8 : 1.1}
        animate={{
          opacity: active ? [0.65, 1, 0.65] : 0.45,
        }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Shield pulse rim */}
      <motion.path
        d="M100 116 C100 64, 155 36, 240 36 C325 36, 380 64, 380 116"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1.2"
        strokeLinecap="round"
        animate={{
          pathLength: active ? [0.3, 1, 0.3] : 0.5,
          opacity: active ? [0.25, 0.9, 0.25] : 0.2,
        }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />

      {active ? (
        <motion.circle
          cx="240"
          cy="52"
          r="3"
          fill="#fbbf24"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.2, 0.85] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
    </g>
  );
}

function PillarIcon({ id, className = "h-3 w-3" }) {
  if (id === 0) {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
        <path d="M8 13V5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M8 7c-1.5.3-2.5 1.2-2.8 2.5M8 7c1.5.3 2.5 1.2 2.8 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="8" cy="3.5" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  if (id === 1) {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
        <rect x="5" y="2.5" width="6" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M7 13.5h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M3 7.5c1.2-1 2.4-1.5 5-1.5s3.8.5 5 1.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path
        d="M3.5 11.5c0-3.5 2-5.8 4.5-5.8s4.5 2.3 4.5 5.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path d="M8 3.5v2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export default function GrowerAdvisoryVisual({ activePillar = 0 }) {
  return (
    <motion.div
      className="relative h-full w-full min-h-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative flex h-full w-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#071526]/85 p-3.5 shadow-2xl backdrop-blur-md sm:p-5 lg:p-6">
        <div
          className="pointer-events-none absolute -right-10 -top-8 h-28 w-28 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mb-1 flex items-center justify-between gap-2 sm:mb-1.5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-soft/90 sm:text-[10px]">
            Grower resilience
          </p>
          <span className="text-[9px] uppercase tracking-[0.14em] text-white/40 sm:text-[10px]">
            {PILLARS[activePillar]?.title}
          </span>
        </div>

        <div className="relative min-h-0 flex-1">
          <svg
            viewBox="0 0 480 150"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Animated grower advisory and resilience visualizer"
          >
            <rect
              x="28"
              y="10"
              width="424"
              height="130"
              rx="14"
              fill="rgba(0,0,0,0.2)"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            <CropField intensified={activePillar === 0 || activePillar === 2} />
            <ProductionLayer active={activePillar === 0} />
            <KnowledgeLayer active={activePillar === 1} />
            <ShieldLayer active={activePillar === 2} />
          </svg>
        </div>

        <div
          className="relative mt-1.5 grid shrink-0 grid-cols-3 gap-1 sm:mt-2 sm:gap-1.5"
          aria-hidden
        >
          {PILLARS.map((pillar) => {
            const isActive = activePillar === pillar.id;
            return (
              <div
                key={pillar.id}
                className={`flex items-center justify-center gap-1 rounded-lg border px-1 py-1.5 transition duration-300 sm:rounded-xl sm:px-2 sm:py-2 ${
                  isActive
                    ? "border-accent-soft/50 bg-accent-soft/15 text-accent-soft"
                    : "border-white/10 bg-white/[0.03] text-white/40"
                }`}
              >
                <PillarIcon id={pillar.id} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span className="text-[8px] font-semibold uppercase tracking-[0.1em] sm:text-[9px]">
                  {pillar.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
