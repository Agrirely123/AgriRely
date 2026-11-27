"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const CYCLE_MS = 3500;

const SURPLUS = [
  { id: "s1", x: 68, y: 58, label: "Farm" },
  { id: "s2", x: 58, y: 118, label: "Origin" },
  { id: "s3", x: 88, y: 168, label: "FPO" },
];

const DEMAND = [
  { id: "d1", x: 392, y: 58, label: "Market" },
  { id: "d2", x: 408, y: 118, label: "Buyer" },
  { id: "d3", x: 380, y: 168, label: "Export" },
];

const CORE = { x: 230, y: 118 };

const PATHS = [
  { d: "M68 58 C120 70, 170 100, 210 112", delay: 0 },
  { d: "M58 118 C110 118, 160 118, 210 118", delay: 0.35 },
  { d: "M88 168 C130 155, 170 135, 210 124", delay: 0.7 },
  { d: "M250 112 C300 100, 350 70, 392 58", delay: 0.2 },
  { d: "M250 118 C300 118, 350 118, 408 118", delay: 0.55 },
  { d: "M250 124 C300 135, 340 155, 380 168", delay: 0.9 },
];

const PILLS = [
  {
    id: 0,
    label: "Women-Owned Enterprise",
    short: "Women-Owned",
    icon: "crown",
  },
  {
    id: 1,
    label: "Horticulture & Agro-Trade",
    short: "Agro-Trade",
    icon: "leaf",
  },
  {
    id: 2,
    label: "Cross-Continent Linkage",
    short: "Linkage",
    icon: "globe",
  },
];

function PillIcon({ type }) {
  if (type === "crown") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden>
        <path
          d="M2.5 11.5 4 5.5l4 3 4-3 1.5 6H2.5Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path d="M3 12.5h10" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "leaf") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden>
        <path
          d="M8 2.5c.35 2 1.4 3.3 3.2 4.1-1.8.8-2.85 2.1-3.2 4.1-.35-2-1.4-3.3-3.2-4.1C6.6 5.8 7.65 4.5 8 2.5Z"
          fill="currentColor"
        />
        <path d="M8 10.5v3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden>
      <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 2.8v10.4M2.8 8h10.4" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
      <path
        d="M4.2 5.3c1 .7 2.3 1.1 3.8 1.1s2.8-.4 3.8-1.1M4.2 10.7c1-.7 2.3-1.1 3.8-1.1s2.8.4 3.8 1.1"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function WhoWeAreLinkageVisual() {
  const [activePill, setActivePill] = useState(0);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (hoveringRef.current) return;
      setActivePill((prev) => (prev + 1) % PILLS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        hoveringRef.current = true;
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
      }}
    >
      <div className="relative flex aspect-[4/3] w-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-[#08172B] via-[#0F2847] to-[#133A3B] p-3.5 shadow-2xl sm:p-5 lg:p-6">
        <div
          className="pointer-events-none absolute -right-10 -top-8 h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mb-1.5 flex items-center justify-between gap-2 sm:mb-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-soft/90 sm:text-[10px]">
            Surplus → Demand
          </p>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
        </div>

        <div className="relative min-h-0 flex-1">
          <svg
            viewBox="0 0 460 230"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Animated surplus to demand global market linkage visualizer"
          >
            <defs>
              <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#e0e666" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.9" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e0e666" stopOpacity="0.4" />
                <stop offset="55%" stopColor="#34d399" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#08172B" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect
              x="16"
              y="12"
              width="428"
              height="206"
              rx="14"
              fill="rgba(0,0,0,0.18)"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            {/* Cluster labels */}
            <text
              x="70"
              y="30"
              textAnchor="middle"
              fill="rgba(52,211,153,0.75)"
              fontSize="8"
              fontFamily="system-ui, sans-serif"
              letterSpacing="0.14em"
            >
              SURPLUS
            </text>
            <text
              x="390"
              y="30"
              textAnchor="middle"
              fill="rgba(125,211,252,0.75)"
              fontSize="8"
              fontFamily="system-ui, sans-serif"
              letterSpacing="0.14em"
            >
              DEMAND
            </text>

            {/* Pathways */}
            {PATHS.map((path) => (
              <g key={path.d}>
                <path
                  d={path.d}
                  fill="none"
                  stroke="url(#flowGrad)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                <circle r="2.8" fill="#e0e666">
                  <animate
                    attributeName="opacity"
                    values="0.15;1;0.15"
                    dur="2s"
                    repeatCount="indefinite"
                    begin={`${path.delay}s`}
                  />
                  <animateMotion
                    dur="2.4s"
                    repeatCount="indefinite"
                    begin={`${path.delay}s`}
                    path={path.d}
                  />
                </circle>
              </g>
            ))}

            {/* Surplus nodes */}
            {SURPLUS.map((node, i) => (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="18"
                  fill="rgba(52,211,153,0.12)"
                  animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.92, 1.06, 0.92] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    delay: i * 0.25,
                    ease: "easeInOut",
                  }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="9"
                  fill="rgba(8,23,43,0.9)"
                  stroke="#34d399"
                  strokeWidth="1.5"
                />
                <circle cx={node.x} cy={node.y} r="3" fill="#34d399" />
              </g>
            ))}

            {/* Demand nodes */}
            {DEMAND.map((node, i) => (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="18"
                  fill="rgba(125,211,252,0.12)"
                  animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.92, 1.06, 0.92] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    delay: 0.4 + i * 0.25,
                    ease: "easeInOut",
                  }}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="9"
                  fill="rgba(8,23,43,0.9)"
                  stroke="#7dd3fc"
                  strokeWidth="1.5"
                />
                <circle cx={node.x} cy={node.y} r="3" fill="#e0e666" />
              </g>
            ))}

            {/* AgriRely Core */}
            <circle cx={CORE.x} cy={CORE.y} r="48" fill="url(#coreGlow)" />
            <motion.circle
              cx={CORE.x}
              cy={CORE.y}
              r="36"
              fill="none"
              stroke="#34d399"
              strokeWidth="1"
              strokeDasharray="5 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: `${CORE.x}px ${CORE.y}px` }}
            />
            <motion.circle
              cx={CORE.x}
              cy={CORE.y}
              r="28"
              fill="rgba(8,23,43,0.92)"
              stroke="#e0e666"
              strokeWidth="1.6"
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx={CORE.x}
              cy={CORE.y}
              r="42"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="0.9"
              animate={{ opacity: [0.15, 0.45, 0.15], scale: [0.94, 1.04, 0.94] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: `${CORE.x}px ${CORE.y}px` }}
            />
            {/* Geometric emblem */}
            <path
              d={`M${CORE.x} ${CORE.y - 12} L${CORE.x + 11} ${CORE.y + 6} H${CORE.x - 11} Z`}
              fill="none"
              stroke="#e0e666"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <circle cx={CORE.x} cy={CORE.y + 1} r="2.2" fill="#34d399" />
            <text
              x={CORE.x}
              y={CORE.y + 22}
              textAnchor="middle"
              fill="rgba(224,230,102,0.9)"
              fontSize="7"
              fontFamily="system-ui, sans-serif"
              fontWeight="600"
              letterSpacing="0.1em"
            >
              AGRIRELY
            </text>
            <text
              x={CORE.x}
              y={CORE.y + 32}
              textAnchor="middle"
              fill="rgba(255,255,255,0.55)"
              fontSize="6"
              fontFamily="system-ui, sans-serif"
              letterSpacing="0.12em"
            >
              CORE
            </text>
          </svg>
        </div>

        {/* Status pills */}
        <div
          className="relative mt-2 grid shrink-0 grid-cols-3 gap-1 sm:mt-2.5 sm:gap-1.5"
          role="tablist"
          aria-label="Company highlights"
        >
          {PILLS.map((pill) => {
            const isActive = activePill === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onMouseEnter={() => {
                  hoveringRef.current = true;
                  setActivePill(pill.id);
                }}
                onMouseLeave={() => {
                  hoveringRef.current = false;
                }}
                onFocus={() => {
                  hoveringRef.current = true;
                  setActivePill(pill.id);
                }}
                onBlur={() => {
                  hoveringRef.current = false;
                }}
                className={`relative flex flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-center transition sm:flex-row sm:justify-center sm:gap-1.5 sm:rounded-xl sm:px-2 sm:py-2 ${
                  isActive ? "text-[#08172B]" : "text-white/50 hover:text-white/80"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="who-we-are-pill"
                    className="absolute inset-0 rounded-lg bg-accent-soft sm:rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">
                  <PillIcon type={pill.icon} />
                </span>
                <span className="relative z-10 text-[7px] font-semibold uppercase tracking-[0.06em] sm:text-[8px] sm:tracking-[0.08em]">
                  <span className="sm:hidden">{pill.short}</span>
                  <span className="hidden sm:inline">{pill.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
