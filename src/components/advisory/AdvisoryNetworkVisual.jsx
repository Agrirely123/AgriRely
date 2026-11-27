"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CYCLE_MS = 3500;
const CORE = { x: 240, y: 78 };

const STAKEHOLDERS = [
  {
    id: "farmers",
    label: "Farmers",
    focus: "Crop Production & Farm Management",
    x: 72,
    y: 42,
    path: "M200 70 C160 58, 120 48, 90 46",
    accent: "#34d399",
  },
  {
    id: "traders",
    label: "Traders",
    focus: "Market Access & Price Intelligence",
    x: 408,
    y: 42,
    path: "M280 70 C320 58, 360 48, 390 46",
    accent: "#e0e666",
  },
  {
    id: "buyers",
    label: "Buyers",
    focus: "Quality Sourcing & Supply Reliability",
    x: 72,
    y: 122,
    path: "M200 90 C160 100, 120 112, 90 116",
    accent: "#7dd3fc",
  },
  {
    id: "fpos",
    label: "FPOs",
    focus: "Collective Scale & Value-Chain Integration",
    x: 408,
    y: 122,
    path: "M280 90 C320 100, 360 112, 390 116",
    accent: "#fbbf24",
  },
];

function StakeholderIcon({ id, color }) {
  if (id === "farmers") {
    return (
      <g fill="none" stroke={color} strokeWidth="1.35">
        <circle cx="10" cy="6.5" r="2.4" />
        <path d="M5 15c.7-2.4 2.2-3.6 5-3.6s4.3 1.2 5 3.6" strokeLinecap="round" />
        <path
          d="M10 2.2c.3 1.3 1 2.1 2.2 2.7-1.2.6-1.9 1.4-2.2 2.7-.3-1.3-1-2.1-2.2-2.7C9 4.3 9.7 3.5 10 2.2Z"
          fill={color}
          stroke="none"
          opacity="0.8"
        />
      </g>
    );
  }
  if (id === "traders") {
    return (
      <g fill="none" stroke={color} strokeWidth="1.3">
        <path d="M4 13.5V7.5L10 4l6 3.5v6" strokeLinejoin="round" />
        <path d="M7.5 13.5V9.5h5v4" strokeLinejoin="round" />
        <path d="M4 13.5h12" strokeLinecap="round" />
      </g>
    );
  }
  if (id === "buyers") {
    return (
      <g fill="none" stroke={color} strokeWidth="1.25">
        <circle cx="10" cy="10" r="6.2" />
        <path d="M10 3.8v12.4M3.8 10h12.4" strokeLinecap="round" />
        <path
          d="M5.3 6.4c1.2.8 2.7 1.3 4.7 1.3s3.5-.5 4.7-1.3M5.3 13.6c1.2-.8 2.7-1.3 4.7-1.3s3.5.5 4.7 1.3"
          strokeLinecap="round"
        />
      </g>
    );
  }
  return (
    <g fill="none" stroke={color} strokeWidth="1.3">
      <circle cx="7" cy="7" r="2.1" />
      <circle cx="13" cy="7" r="2.1" />
      <circle cx="10" cy="13" r="2.1" />
      <path d="M8.7 8.3l-1 1.4M11.3 8.3l1 1.4M10 10.9v0.1" strokeLinecap="round" />
    </g>
  );
}

export default function AdvisoryNetworkVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const hoveringRef = useRef(false);
  const active = STAKEHOLDERS[activeIndex];

  useEffect(() => {
    const id = window.setInterval(() => {
      if (hoveringRef.current) return;
      setActiveIndex((prev) => (prev + 1) % STAKEHOLDERS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      className="relative h-full w-full min-h-0"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        hoveringRef.current = true;
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
      }}
    >
      <div className="relative flex h-full w-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-[#08172B] via-[#0F2847] to-[#133A3B] p-3.5 shadow-2xl sm:p-5 lg:p-6">
        <div
          className="pointer-events-none absolute -right-10 -top-8 h-28 w-28 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-accent/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mb-1.5 flex items-center justify-between gap-2 sm:mb-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-soft/90 sm:text-[10px]">
            Advisory network
          </p>
          <div className="flex items-center gap-1.5">
            {STAKEHOLDERS.map((node, index) => (
              <span
                key={node.id}
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "scale-125 bg-accent-soft shadow-[0_0_8px_rgba(224,230,102,0.7)]"
                    : "bg-white/25"
                }`}
                aria-hidden
              />
            ))}
          </div>
        </div>

        <div className="relative min-h-0 flex-1">
          <svg
            viewBox="0 0 480 160"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Value-chain advisory network connecting AgriRely to farmers, traders, buyers, and FPOs"
          >
            <defs>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e0e666" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#34d399" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#08172B" stopOpacity="0" />
              </radialGradient>
              {STAKEHOLDERS.map((node) => (
                <linearGradient
                  key={`grad-${node.id}`}
                  id={`pathGrad-${node.id}`}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#e0e666" stopOpacity="0.85" />
                  <stop offset="100%" stopColor={node.accent} stopOpacity="0.9" />
                </linearGradient>
              ))}
            </defs>

            {/* Soft field backdrop */}
            <rect
              x="24"
              y="10"
              width="432"
              height="140"
              rx="16"
              fill="rgba(0,0,0,0.18)"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            {/* Connection paths */}
            {STAKEHOLDERS.map((node, index) => {
              const isActive = index === activeIndex;
              return (
                <g key={`path-${node.id}`}>
                  <path
                    d={node.path}
                    fill="none"
                    stroke={
                      isActive
                        ? `url(#pathGrad-${node.id})`
                        : "rgba(255,255,255,0.14)"
                    }
                    strokeWidth={isActive ? 2 : 1.2}
                    strokeLinecap="round"
                    opacity={isActive ? 1 : 0.55}
                  />
                  {isActive ? (
                    <circle r="3.2" fill={node.accent}>
                      <animate
                        attributeName="opacity"
                        values="0.2;1;0.2"
                        dur="1.6s"
                        repeatCount="indefinite"
                      />
                      <animateMotion
                        dur="1.8s"
                        repeatCount="indefinite"
                        path={node.path}
                      />
                    </circle>
                  ) : null}
                </g>
              );
            })}

            {/* Central core */}
            <circle cx={CORE.x} cy={CORE.y} r="42" fill="url(#coreGlow)" />
            <motion.circle
              cx={CORE.x}
              cy={CORE.y}
              r="28"
              fill="rgba(8,23,43,0.9)"
              stroke="#e0e666"
              strokeWidth="1.6"
              animate={{
                strokeOpacity: [0.55, 1, 0.55],
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.circle
              cx={CORE.x}
              cy={CORE.y}
              r="36"
              fill="none"
              stroke="#34d399"
              strokeWidth="1"
              animate={{ opacity: [0.15, 0.45, 0.15], scale: [0.94, 1.04, 0.94] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: `${CORE.x}px ${CORE.y}px` }}
            />
            <text
              x={CORE.x}
              y={CORE.y - 4}
              textAnchor="middle"
              fill="#e0e666"
              fontSize="8"
              fontFamily="system-ui, sans-serif"
              fontWeight="600"
              letterSpacing="0.08em"
            >
              AGRIRELY
            </text>
            <text
              x={CORE.x}
              y={CORE.y + 8}
              textAnchor="middle"
              fill="rgba(255,255,255,0.72)"
              fontSize="7"
              fontFamily="system-ui, sans-serif"
              letterSpacing="0.1em"
            >
              ADVISORY CORE
            </text>

            {/* Stakeholder nodes */}
            {STAKEHOLDERS.map((node, index) => {
              const isActive = index === activeIndex;
              return (
                <g
                  key={node.id}
                  style={{ cursor: "pointer" }}
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  {isActive ? (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="26"
                      fill={node.accent}
                      initial={{ opacity: 0.12 }}
                      animate={{ opacity: [0.12, 0.28, 0.12] }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  ) : null}
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={isActive ? 18 : 15}
                    fill="rgba(8,23,43,0.92)"
                    stroke={node.accent}
                    strokeWidth={isActive ? 1.8 : 1.2}
                    animate={{
                      scale: isActive ? [1, 1.06, 1] : 1,
                    }}
                    transition={{
                      duration: isActive ? 1.6 : 0.3,
                      repeat: isActive ? Infinity : 0,
                      ease: "easeInOut",
                    }}
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                  <g transform={`translate(${node.x - 10}, ${node.y - 10})`}>
                    <StakeholderIcon id={node.id} color={node.accent} />
                  </g>
                  <text
                    x={node.x}
                    y={node.y + (node.y < 80 ? -24 : 30)}
                    textAnchor="middle"
                    fill={
                      isActive ? "rgba(224,230,102,0.95)" : "rgba(255,255,255,0.65)"
                    }
                    fontSize="8"
                    fontFamily="system-ui, sans-serif"
                    fontWeight="600"
                    letterSpacing="0.1em"
                  >
                    {node.label.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Focus glass bar */}
        <div className="relative mt-2 shrink-0 overflow-hidden rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 backdrop-blur-md sm:mt-2.5 sm:px-3.5 sm:py-2.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border"
                style={{
                  borderColor: `${active.accent}55`,
                  backgroundColor: `${active.accent}18`,
                  color: active.accent,
                }}
              >
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden>
                  <StakeholderIcon id={active.id} color="currentColor" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-accent-soft sm:text-[10px]">
                  {active.label}
                </p>
                <p className="truncate text-[11px] leading-snug text-white/75 sm:text-xs">
                  {active.focus}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
