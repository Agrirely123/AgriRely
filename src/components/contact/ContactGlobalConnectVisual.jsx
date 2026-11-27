"use client";

import { motion } from "framer-motion";

const HUBS = [
  { id: "india", cx: 210, cy: 88, r: 5, label: "IN" },
  { id: "uae", cx: 268, cy: 72, r: 3.5 },
  { id: "eu", cx: 300, cy: 48, r: 3.5 },
  { id: "us", cx: 118, cy: 62, r: 3.5 },
  { id: "sea", cx: 340, cy: 98, r: 3.5 },
  { id: "af", cx: 250, cy: 112, r: 3 },
];

const ARCS = [
  { d: "M210 88 C170 70, 140 65, 118 62", delay: 0 },
  { d: "M210 88 C235 70, 255 68, 268 72", delay: 0.35 },
  { d: "M210 88 C250 55, 280 45, 300 48", delay: 0.7 },
  { d: "M210 88 C260 100, 310 105, 340 98", delay: 1.05 },
  { d: "M210 88 C230 105, 240 112, 250 112", delay: 1.4 },
];

const STATUS = [
  {
    id: "desk",
    title: "Global Trade Desk Active",
    pulse: true,
    position: "left-3 top-3 sm:left-4 sm:top-4",
    delay: 0,
  },
  {
    id: "reach",
    title: "Pan-India & International Reach",
    pulse: false,
    position: "right-3 top-[38%] sm:right-4 sm:top-[36%]",
    delay: 0.8,
  },
  {
    id: "support",
    title: "Dedicated Partner Support",
    pulse: false,
    position: "bottom-3 left-3 sm:bottom-4 sm:left-4",
    delay: 1.6,
  },
];

export default function ContactGlobalConnectVisual() {
  return (
    <motion.div
      className="relative h-full w-full min-h-0"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative flex h-full w-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-[#08172B] via-[#0F2847] to-[#133A3B] p-3.5 shadow-2xl sm:p-5 lg:p-6">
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
            Global connect
          </p>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
        </div>

        <div className="relative min-h-0 flex-1">
          <svg
            viewBox="0 0 440 160"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Animated global trade desk and partnership network"
          >
            <defs>
              <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.2" />
                <stop offset="55%" stopColor="#0F2847" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#08172B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#e0e666" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.55" />
              </linearGradient>
            </defs>

            <rect
              x="16"
              y="8"
              width="408"
              height="144"
              rx="14"
              fill="rgba(0,0,0,0.18)"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            {/* Concentric radar / globe rings */}
            <circle cx="210" cy="88" r="62" fill="url(#globeGlow)" />
            {[28, 44, 62].map((r, i) => (
              <motion.circle
                key={r}
                cx="210"
                cy="88"
                r={r}
                fill="none"
                stroke="rgba(52,211,153,0.28)"
                strokeWidth="1"
                animate={{ opacity: [0.2, 0.55, 0.2], scale: [0.96, 1.02, 0.96] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  delay: i * 0.35,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "210px 88px" }}
              />
            ))}

            {/* Soft latitude lines */}
            <ellipse
              cx="210"
              cy="88"
              rx="58"
              ry="22"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
            <ellipse
              cx="210"
              cy="88"
              rx="58"
              ry="38"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
            <line
              x1="152"
              y1="88"
              x2="268"
              y2="88"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />

            {/* Trade arcs + pulses */}
            {ARCS.map((arc) => (
              <g key={arc.d}>
                <path
                  d={arc.d}
                  fill="none"
                  stroke="url(#arcGrad)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <circle r="2.6" fill="#e0e666">
                  <animate
                    attributeName="opacity"
                    values="0.15;1;0.15"
                    dur="2.2s"
                    repeatCount="indefinite"
                    begin={`${arc.delay}s`}
                  />
                  <animateMotion
                    dur="2.4s"
                    repeatCount="indefinite"
                    begin={`${arc.delay}s`}
                    path={arc.d}
                  />
                </circle>
              </g>
            ))}

            {/* Partner hubs */}
            {HUBS.map((hub) => (
              <g key={hub.id}>
                <motion.circle
                  cx={hub.cx}
                  cy={hub.cy}
                  r={hub.r + 4}
                  fill={hub.id === "india" ? "rgba(224,230,102,0.2)" : "rgba(52,211,153,0.12)"}
                  animate={{ opacity: [0.35, 0.85, 0.35] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: hub.id === "india" ? 0 : 0.4,
                  }}
                />
                <circle
                  cx={hub.cx}
                  cy={hub.cy}
                  r={hub.r}
                  fill={hub.id === "india" ? "#e0e666" : "#34d399"}
                />
                {hub.label ? (
                  <text
                    x={hub.cx}
                    y={hub.cy + 16}
                    textAnchor="middle"
                    fill="rgba(224,230,102,0.9)"
                    fontSize="7"
                    fontFamily="system-ui, sans-serif"
                    fontWeight="600"
                    letterSpacing="0.12em"
                  >
                    {hub.label}
                  </text>
                ) : null}
              </g>
            ))}
          </svg>

          {/* Floating status indicators */}
          {STATUS.map((item) => (
            <motion.div
              key={item.id}
              className={`pointer-events-none absolute z-10 max-w-[11.5rem] sm:max-w-[13rem] ${item.position}`}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
            >
              <div className="rounded-xl border border-white/15 bg-white/10 px-2.5 py-2 shadow-lg backdrop-blur-md sm:px-3 sm:py-2.5">
                <div className="flex items-center gap-2">
                  {item.pulse ? (
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.22)]" />
                    </span>
                  ) : (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-soft/80" />
                  )}
                  <p className="text-[10px] font-semibold leading-snug tracking-tight text-white sm:text-[11px]">
                    {item.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
