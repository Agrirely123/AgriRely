"use client";

import { motion } from "framer-motion";

const STAGES = [
  { id: 0, accent: "#34d399" },
  { id: 1, accent: "#e0e666" },
  { id: 2, accent: "#7dd3fc" },
  { id: 3, accent: "#a78bfa" },
  { id: 4, accent: "#fbbf24" },
];

function BaseFlow({ dimmed }) {
  return (
    <g opacity={dimmed ? 0.35 : 0.55}>
      {/* Farmer / FPO origins */}
      <circle cx="56" cy="48" r="10" fill="rgba(52,211,153,0.15)" stroke="#34d399" strokeWidth="1.2" />
      <circle cx="56" cy="98" r="10" fill="rgba(52,211,153,0.15)" stroke="#34d399" strokeWidth="1.2" />
      <text x="56" y="52" textAnchor="middle" fill="#34d399" fontSize="6" fontFamily="system-ui">F</text>
      <text x="56" y="102" textAnchor="middle" fill="#34d399" fontSize="6" fontFamily="system-ui">P</text>

      {/* Procurement hub */}
      <rect x="140" y="58" width="36" height="36" rx="8" fill="rgba(224,230,102,0.1)" stroke="#e0e666" strokeWidth="1.2" />
      <circle cx="158" cy="76" r="4" fill="#e0e666" opacity="0.85" />

      {/* Buyer hub */}
      <circle cx="420" cy="76" r="14" fill="rgba(125,211,252,0.12)" stroke="#7dd3fc" strokeWidth="1.3" />
      <circle cx="420" cy="76" r="4" fill="#7dd3fc" />

      {/* Base path */}
      <path
        d="M66 48 C100 48, 120 70, 140 72"
        fill="none"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.2"
      />
      <path
        d="M66 98 C100 98, 120 82, 140 80"
        fill="none"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.2"
      />
      <path
        d="M176 76 H406"
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
    </g>
  );
}

function SourcingLayer({ active }) {
  return (
    <g opacity={active ? 1 : 0.2}>
      {[
        { path: "M66 48 C100 48, 120 70, 140 72", delay: 0 },
        { path: "M66 98 C100 98, 120 82, 140 80", delay: 0.45 },
      ].map((item, i) => (
        <g key={i}>
          <path
            d={item.path}
            fill="none"
            stroke={active ? "#34d399" : "rgba(52,211,153,0.25)"}
            strokeWidth={active ? 2 : 1.2}
            strokeLinecap="round"
          />
          {active ? (
            <circle r="3" fill="#34d399">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="1.5s" repeatCount="indefinite" begin={`${item.delay}s`} />
              <animateMotion dur="1.8s" repeatCount="indefinite" begin={`${item.delay}s`} path={item.path} />
            </circle>
          ) : null}
        </g>
      ))}
      <motion.rect
        x="140"
        y="58"
        width="36"
        height="36"
        rx="8"
        fill="rgba(224,230,102,0.12)"
        stroke="#e0e666"
        strokeWidth="1.5"
        animate={{
          opacity: active ? [0.6, 1, 0.6] : 0.35,
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </g>
  );
}

function QualityLayer({ active }) {
  return (
    <g opacity={active ? 1 : 0.2}>
      {/* GlobalG.A.P. / compliance ring at hub */}
      <motion.circle
        cx="158"
        cy="76"
        r="22"
        fill="none"
        stroke="#34d399"
        strokeWidth="1.6"
        strokeDasharray="6 4"
        animate={{
          rotate: active ? 360 : 0,
          opacity: active ? [0.45, 1, 0.45] : 0.25,
        }}
        transition={{
          rotate: { duration: 6, repeat: Infinity, ease: "linear" },
          opacity: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ transformOrigin: "158px 76px" }}
      />
      <motion.circle
        cx="158"
        cy="76"
        r="14"
        fill="none"
        stroke="#e0e666"
        strokeWidth="1.3"
        animate={{
          scale: active ? [0.9, 1.08, 0.9] : 1,
          opacity: active ? 1 : 0.3,
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "158px 76px" }}
      />

      {/* Traceability path lighting */}
      <motion.path
        d="M176 76 H406"
        fill="none"
        stroke="#34d399"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{
          pathLength: active ? [0.15, 1, 0.15] : 0.2,
          opacity: active ? [0.4, 1, 0.4] : 0.2,
        }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      {[220, 280, 340, 400].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={76}
          r={2.8}
          fill="#e0e666"
          animate={{
            opacity: active ? [0.2, 1, 0.2] : 0.15,
            scale: active ? [0.8, 1.25, 0.8] : 1,
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            delay: i * 0.22,
            ease: "easeInOut",
          }}
        />
      ))}
    </g>
  );
}

function IntelligenceLayer({ active }) {
  const line =
    "M190 108 C210 100, 225 118, 245 92 C265 66, 285 78, 305 70 C325 62, 345 48, 370 54 C390 58, 400 44, 415 50";
  const area = `${line} L415 120 L190 120 Z`;

  return (
    <g opacity={active ? 1 : 0.18}>
      <defs>
        <linearGradient id="intelArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity={active ? 0.35 : 0.1} />
          <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#intelArea)"
        animate={{ opacity: active ? 1 : 0.3 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{
          pathLength: active ? 1 : 0.25,
          opacity: active ? 1 : 0.3,
        }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      {[245, 305, 370, 415].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={i === 0 ? 92 : i === 1 ? 70 : i === 2 ? 54 : 50}
          r="2.6"
          fill="#7dd3fc"
          animate={{
            opacity: active ? [0.3, 1, 0.3] : 0.2,
            scale: active ? [0.85, 1.2, 0.85] : 1,
          }}
          transition={{
            duration: 1.7,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </g>
  );
}

function LogisticsLayer({ active }) {
  const lanes = [
    { y: 58, delay: 0 },
    { y: 76, delay: 0.35 },
    { y: 94, delay: 0.7 },
  ];

  return (
    <g opacity={active ? 1 : 0.2}>
      {lanes.map((lane) => (
        <g key={lane.y}>
          <path
            d={`M176 ${lane.y} H406`}
            fill="none"
            stroke={active ? "rgba(167,139,250,0.45)" : "rgba(255,255,255,0.12)"}
            strokeWidth="1.3"
            strokeDasharray="5 6"
          />
          {active ? (
            <motion.rect
              y={lane.y - 3}
              width="14"
              height="6"
              rx="2"
              fill="#a78bfa"
              initial={{ x: 176, opacity: 0 }}
              animate={{ x: [176, 400], opacity: [0, 1, 1, 0] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: lane.delay,
                ease: "easeInOut",
                times: [0, 0.15, 0.85, 1],
              }}
            />
          ) : null}
        </g>
      ))}
      <motion.circle
        cx="420"
        cy="76"
        r="16"
        fill="none"
        stroke="#7dd3fc"
        strokeWidth="1.4"
        animate={{
          opacity: active ? [0.35, 1, 0.35] : 0.25,
          scale: active ? [0.92, 1.08, 0.92] : 1,
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "420px 76px" }}
      />
    </g>
  );
}

function FinancialLayer({ active }) {
  return (
    <g opacity={active ? 1 : 0.2}>
      <defs>
        <linearGradient id="finShield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity={active ? 0.4 : 0.12} />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path
        d="M300 118 C300 70, 340 48, 390 48 C430 48, 450 70, 450 118"
        fill="url(#finShield)"
        stroke={active ? "#e0e666" : "rgba(224,230,102,0.25)"}
        strokeWidth={active ? 1.6 : 1.1}
        animate={{ opacity: active ? [0.65, 1, 0.65] : 0.4 }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Growth trajectory */}
      <motion.path
        d="M300 110 C330 100, 360 78, 400 58 C415 50, 425 46, 438 42"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{
          pathLength: active ? 1 : 0.2,
          opacity: active ? 1 : 0.25,
        }}
        transition={{ duration: 1.3, ease: "easeInOut" }}
      />

      {[330, 370, 410, 438].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={i === 0 ? 100 : i === 1 ? 78 : i === 2 ? 52 : 42}
          r="2.8"
          fill={i === 3 ? "#e0e666" : "#fbbf24"}
          animate={{
            opacity: active ? [0.3, 1, 0.3] : 0.2,
            scale: active ? [0.85, 1.2, 0.85] : 1,
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            delay: i * 0.18,
          }}
        />
      ))}
    </g>
  );
}

function StageDot({ id, active, accent }) {
  const icons = [
    // sourcing
    <path key="0" d="M8 3.5v9M5 8.5l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
    // QA
    <g key="1" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="8" cy="8" r="4.5" />
      <path d="M6 8l1.5 1.5L10.5 6" strokeLinecap="round" strokeLinejoin="round" />
    </g>,
    // intel
    <path key="2" d="M3.5 11.5l3-4 2.5 2.5 3.5-5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
    // logistics
    <g key="3" fill="none" stroke="currentColor" strokeWidth="1.3">
      <path d="M2.5 8h7l2.5-2.5H14" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="5" cy="11.5" r="1.3" />
      <circle cx="11.5" cy="11.5" r="1.3" />
    </g>,
    // financial
    <path key="4" d="M8 3.5c2.5 0 4.5 2 4.5 5.5S8 14.5 8 14.5 3.5 12 3.5 9 5.5 3.5 8 3.5Z" stroke="currentColor" strokeWidth="1.25" fill="none" />,
  ];

  return (
    <div
      className={`flex h-7 w-7 items-center justify-center rounded-full border transition duration-300 sm:h-8 sm:w-8 ${
        active
          ? "border-transparent text-[#08172B]"
          : "border-white/15 bg-white/[0.04] text-white/40"
      }`}
      style={active ? { backgroundColor: accent } : undefined}
      aria-hidden
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
        {icons[id]}
      </svg>
    </div>
  );
}

export default function MarketAdvisoryVisual({ activeOffering = 0 }) {
  return (
    <motion.div
      className="relative h-full w-full min-h-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative flex h-full w-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-[#08172B] via-[#0F2847] to-[#133A3B] p-3.5 shadow-2xl sm:p-5 lg:p-6">
        <div
          className="pointer-events-none absolute -right-10 -top-8 h-28 w-28 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mb-1 flex items-center justify-between gap-2 sm:mb-1.5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-soft/90 sm:text-[10px]">
            Market ecosystem
          </p>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
        </div>

        <div className="relative min-h-0 flex-1">
          <svg
            viewBox="0 0 480 140"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Animated B2B supply chain, QA traceability and market intelligence visualizer"
          >
            <rect
              x="20"
              y="12"
              width="440"
              height="116"
              rx="14"
              fill="rgba(0,0,0,0.2)"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            <BaseFlow dimmed={activeOffering !== 0} />
            <SourcingLayer active={activeOffering === 0} />
            <QualityLayer active={activeOffering === 1} />
            <IntelligenceLayer active={activeOffering === 2} />
            <LogisticsLayer active={activeOffering === 3} />
            <FinancialLayer active={activeOffering === 4} />
          </svg>
        </div>

        <div
          className="relative mt-1.5 flex shrink-0 items-center justify-center gap-1.5 sm:mt-2 sm:gap-2"
          aria-hidden
        >
          {STAGES.map((stage) => (
            <StageDot
              key={stage.id}
              id={stage.id}
              active={activeOffering === stage.id}
              accent={stage.accent}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
