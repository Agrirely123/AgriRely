"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const COMMODITIES = [
  {
    id: "grains",
    label: "Grains",
    line: "M8 52 C28 48, 42 58, 58 40 C74 22, 90 28, 108 34 C126 40, 142 18, 160 24 C178 30, 192 14, 212 20",
    area: "M8 52 C28 48, 42 58, 58 40 C74 22, 90 28, 108 34 C126 40, 142 18, 160 24 C178 30, 192 14, 212 20 L212 68 L8 68 Z",
    accent: "#e0e666",
  },
  {
    id: "pulses",
    label: "Pulses",
    line: "M8 44 C26 50, 40 36, 56 42 C72 48, 88 28, 106 32 C124 36, 140 48, 158 30 C176 12, 194 26, 212 18",
    area: "M8 44 C26 50, 40 36, 56 42 C72 48, 88 28, 106 32 C124 36, 140 48, 158 30 C176 12, 194 26, 212 18 L212 68 L8 68 Z",
    accent: "#34d399",
  },
  {
    id: "spices",
    label: "Spices",
    line: "M8 50 C24 38, 40 54, 58 46 C76 38, 92 20, 110 28 C128 36, 146 16, 164 22 C182 28, 196 12, 212 16",
    area: "M8 50 C24 38, 40 54, 58 46 C76 38, 92 20, 110 28 C128 36, 146 16, 164 22 C182 28, 196 12, 212 16 L212 68 L8 68 Z",
    accent: "#fbbf24",
  },
];

const CYCLE_MS = 3500;

const NODES = [
  { id: "farmers", label: "Farmers", x: 56, y: 48 },
  { id: "platform", label: "AgriRely Platform", x: 200, y: 48 },
  { id: "buyers", label: "Global Buyers", x: 344, y: 48 },
];

function StatusBadge({ label, tone = "emerald" }) {
  const color =
    tone === "sky"
      ? "border-sky-300/30 bg-sky-400/10 text-sky-100"
      : "border-emerald-300/30 bg-emerald-400/10 text-emerald-100";
  const dot = tone === "sky" ? "bg-sky-300" : "bg-emerald-300";

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 ${color}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full ${dot} opacity-60`}
        />
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dot}`} />
      </span>
      <span className="text-[8px] font-semibold uppercase tracking-[0.12em] sm:text-[9px]">
        {label}
      </span>
    </div>
  );
}

function MarketPulse({ activeIndex, onSelect }) {
  const active = COMMODITIES[activeIndex];

  return (
    <div className="relative min-h-0 flex-1">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-soft/90 sm:text-[10px]">
            Market pulse
          </p>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge label="Transparent Pricing" tone="emerald" />
          <StatusBadge label="Risk Hedged" tone="sky" />
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Commodity categories"
        className="mb-2 flex gap-1 sm:gap-1.5"
      >
        {COMMODITIES.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(index)}
              className={`relative rounded-md px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] transition sm:rounded-lg sm:px-2.5 sm:py-1.5 sm:text-[10px] ${
                isActive
                  ? "text-[#08172B]"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="trading-commodity-pill"
                  className="absolute inset-0 rounded-md sm:rounded-lg"
                  style={{ backgroundColor: item.accent }}
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              ) : null}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="relative h-[4.75rem] overflow-hidden rounded-xl border border-white/10 bg-black/20 sm:h-[5.5rem]">
        <svg
          viewBox="0 0 220 72"
          className="h-full w-full"
          preserveAspectRatio="none"
          role="img"
          aria-label={`${active.label} commodity trend chart`}
        >
          <defs>
            <linearGradient id={`areaGrad-${active.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={active.accent} stopOpacity="0.35" />
              <stop offset="100%" stopColor={active.accent} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {[18, 36, 54].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="220"
              y2={y}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          ))}

          <AnimatePresence mode="wait">
            <motion.g
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <motion.path
                d={active.area}
                fill={`url(#areaGrad-${active.id})`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
              <motion.path
                d={active.line}
                fill="none"
                stroke={active.accent}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
              {[58, 108, 160, 212].map((cx, i) => (
                <motion.circle
                  key={cx}
                  cx={cx}
                  cy={
                    i === 0
                      ? active.id === "pulses"
                        ? 42
                        : active.id === "spices"
                          ? 46
                          : 40
                      : i === 1
                        ? 34
                        : i === 2
                          ? active.id === "pulses"
                            ? 30
                            : 24
                          : active.id === "grains"
                            ? 20
                            : 18
                  }
                  r="2.4"
                  fill={active.accent}
                  animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.2, 0.85] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: i * 0.25,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.g>
          </AnimatePresence>
        </svg>
      </div>
    </div>
  );
}

function NodeIconSvg({ id, color }) {
  if (id === "farmers") {
    return (
      <g fill="none" stroke={color} strokeWidth="1.3">
        <circle cx="8" cy="5" r="2.2" />
        <path d="M3.5 14c.7-2.2 2-3.3 4.5-3.3S11.8 11.8 12.5 14" strokeLinecap="round" />
        <path
          d="M8 1.8c.25 1.1.9 1.8 1.9 2.3-1 .5-1.65 1.2-1.9 2.3-.25-1.1-.9-1.8-1.9-2.3.99-.5 1.64-1.2 1.9-2.3Z"
          fill={color}
          stroke="none"
          opacity="0.75"
        />
      </g>
    );
  }
  if (id === "buyers") {
    return (
      <g fill="none" stroke={color} strokeWidth="1.2">
        <circle cx="8" cy="8" r="5.2" />
        <path d="M8 2.8v10.4M2.8 8h10.4" strokeLinecap="round" />
        <path
          d="M4.2 5.2c1 .7 2.2 1.1 3.8 1.1s2.8-.4 3.8-1.1M4.2 10.8c1-.7 2.2-1.1 3.8-1.1s2.8.4 3.8 1.1"
          strokeLinecap="round"
        />
      </g>
    );
  }
  return (
    <g fill={color} stroke={color} strokeWidth="1.15">
      <circle cx="3.2" cy="8" r="1.5" stroke="none" />
      <circle cx="12.8" cy="4" r="1.5" stroke="none" />
      <circle cx="12.8" cy="12" r="1.5" stroke="none" />
      <path
        d="M4.7 8H9.5M4.7 8L11.5 4.4M4.7 8l6.8 3.6"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

function EcosystemFlow() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="relative mt-3 shrink-0 border-t border-white/10 pt-3 sm:mt-3.5 sm:pt-3.5">
      <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45 sm:text-[10px]">
        Ecosystem flow
      </p>

      <div className="relative h-[5.25rem] sm:h-[5.75rem]">
        <svg
          viewBox="0 0 400 100"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Farmers to AgriRely Platform to Global Buyers flow"
        >
          <defs>
            <linearGradient id="flowLeft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#e0e666" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="flowRight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#e0e666" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Bidirectional paths */}
          <path
            d="M88 48 C120 48, 140 48, 168 48"
            fill="none"
            stroke="url(#flowLeft)"
            strokeWidth="1.6"
          />
          <path
            d="M88 56 C120 62, 140 62, 168 56"
            fill="none"
            stroke="rgba(52,211,153,0.25)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          <path
            d="M232 48 C260 48, 280 48, 312 48"
            fill="none"
            stroke="url(#flowRight)"
            strokeWidth="1.6"
          />
          <path
            d="M232 56 C260 62, 280 62, 312 56"
            fill="none"
            stroke="rgba(125,211,252,0.25)"
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />

          {/* Traveling pulses: Farmers → Platform */}
          <motion.circle
            r="3"
            fill="#34d399"
            animate={{ cx: [88, 168], opacity: [0.2, 1, 0.2] }}
            cy={48}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            r="2.2"
            fill="#e0e666"
            animate={{ cx: [168, 88], opacity: [0.15, 0.85, 0.15] }}
            cy={56}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
          />

          {/* Traveling pulses: Platform → Buyers */}
          <motion.circle
            r="3"
            fill="#e0e666"
            animate={{ cx: [232, 312], opacity: [0.2, 1, 0.2] }}
            cy={48}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
          />
          <motion.circle
            r="2.2"
            fill="#7dd3fc"
            animate={{ cx: [312, 232], opacity: [0.15, 0.85, 0.15] }}
            cy={56}
            transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut", delay: 0.65 }}
          />

          {NODES.map((node) => {
            const isHot = hovered === node.id || node.id === "platform";
            const tone =
              node.id === "farmers"
                ? "#34d399"
                : node.id === "buyers"
                  ? "#7dd3fc"
                  : "#e0e666";

            return (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.id === "platform" ? 22 : 18}
                  fill="rgba(8,23,43,0.85)"
                  stroke={tone}
                  strokeWidth={isHot ? 1.8 : 1.2}
                  animate={{
                    opacity: isHot ? 1 : 0.85,
                  }}
                  onMouseEnter={() => setHovered(node.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{ cursor: "pointer" }}
                />
                {node.id === "platform" ? (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={28}
                    fill="none"
                    stroke={tone}
                    strokeWidth={1}
                    animate={{ opacity: [0.15, 0.45, 0.15], scale: [0.92, 1.05, 0.92] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                ) : null}
                <g
                  transform={`translate(${node.x - 8}, ${node.y - 8})`}
                  className="pointer-events-none"
                >
                  <NodeIconSvg id={node.id} color={tone} />
                </g>
                <text
                  x={node.x}
                  y={node.y + 34}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.7)"
                  fontSize="8"
                  fontFamily="system-ui, sans-serif"
                  letterSpacing="0.08em"
                  style={{ textTransform: "uppercase" }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default function TradingPlatformVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (hoveringRef.current) return;
      setActiveIndex((prev) => (prev + 1) % COMMODITIES.length);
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
      <div className="relative flex h-full w-full min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-gradient-to-br from-[#08172B] via-[#0E2646] to-[#12383A] p-3.5 shadow-2xl sm:p-5 lg:p-6">
        <div
          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent/15 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-10 left-0 h-28 w-28 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />

        <MarketPulse activeIndex={activeIndex} onSelect={setActiveIndex} />
        <EcosystemFlow />
      </div>
    </motion.div>
  );
}
