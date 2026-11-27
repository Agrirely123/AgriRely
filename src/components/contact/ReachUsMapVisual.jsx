"use client";

import { motion } from "framer-motion";

const PUNE = { x: 332, y: 112 };

const HUBS = [
  {
    id: "pune",
    label: "Pune",
    region: "corporateHQ",
    x: PUNE.x,
    y: PUNE.y,
    tone: "hq",
  },
  {
    id: "delhi",
    label: "Delhi NCR",
    region: "india",
    x: 338,
    y: 86,
    tone: "india",
  },
  {
    id: "mumbai",
    label: "Mumbai",
    region: "india",
    x: 320,
    y: 108,
    tone: "india",
  },
  {
    id: "us",
    label: "US",
    region: "global",
    x: 92,
    y: 88,
    tone: "global",
  },
  {
    id: "uae",
    label: "UAE",
    region: "global",
    x: 278,
    y: 102,
    tone: "global",
  },
  {
    id: "mauritius",
    label: "Mauritius",
    region: "global",
    x: 298,
    y: 148,
    tone: "global",
  },
  {
    id: "singapore",
    label: "Singapore",
    region: "global",
    x: 372,
    y: 128,
    tone: "global",
  },
  {
    id: "hongkong",
    label: "Hong Kong",
    region: "global",
    x: 388,
    y: 98,
    tone: "global",
  },
];

const ARCS = [
  { id: "to-delhi", region: "india", d: "M332 112 C334 100, 336 92, 338 86" },
  { id: "to-mumbai", region: "india", d: "M332 112 C328 110, 324 109, 320 108" },
  { id: "to-us", region: "global", d: "M332 112 C250 70, 160 75, 92 88" },
  { id: "to-uae", region: "global", d: "M332 112 C310 104, 292 100, 278 102" },
  { id: "to-mauritius", region: "global", d: "M332 112 C320 130, 308 145, 298 148" },
  { id: "to-singapore", region: "global", d: "M332 112 C348 120, 362 126, 372 128" },
  { id: "to-hongkong", region: "global", d: "M332 112 C352 100, 372 96, 388 98" },
];

function toneColor(tone) {
  if (tone === "hq") return "#e0e666";
  if (tone === "india") return "#34d399";
  return "#7dd3fc";
}

function DottedWorld() {
  // Stylized continent silhouettes as soft dotted clusters
  const clusters = [
    // Americas
    { cx: 95, cy: 90, rx: 42, ry: 48, dens: 28 },
    { cx: 110, cy: 145, rx: 28, ry: 36, dens: 18 },
    // Europe / Africa
    { cx: 235, cy: 70, rx: 34, ry: 24, dens: 20 },
    { cx: 245, cy: 125, rx: 32, ry: 42, dens: 24 },
    // Middle East / India
    { cx: 300, cy: 100, rx: 22, ry: 20, dens: 14 },
    { cx: 335, cy: 110, rx: 26, ry: 28, dens: 18 },
    // SE Asia / East Asia
    { cx: 380, cy: 95, rx: 30, ry: 26, dens: 18 },
    { cx: 395, cy: 135, rx: 22, ry: 18, dens: 12 },
    // Australia
    { cx: 400, cy: 160, rx: 26, ry: 16, dens: 12 },
  ];

  const dots = [];
  clusters.forEach((c, ci) => {
    for (let i = 0; i < c.dens; i += 1) {
      const a = (i / c.dens) * Math.PI * 2 + ci;
      const r = 0.35 + (i % 5) * 0.12;
      const x = c.cx + Math.cos(a) * c.rx * r;
      const y = c.cy + Math.sin(a) * c.ry * r * 0.9;
      dots.push({ x, y, key: `${ci}-${i}` });
    }
  });

  return (
    <g>
      {/* Soft ocean grid */}
      {Array.from({ length: 10 }).map((_, i) => (
        <line
          key={`h-${i}`}
          x1="28"
          y1={28 + i * 16}
          x2="452"
          y2={28 + i * 16}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={`v-${i}`}
          x1={36 + i * 30}
          y1="24"
          x2={36 + i * 30}
          y2="176"
          stroke="rgba(255,255,255,0.035)"
          strokeWidth="1"
        />
      ))}
      {dots.map((d) => (
        <circle
          key={d.key}
          cx={d.x}
          cy={d.y}
          r="1.35"
          fill="rgba(148, 197, 180, 0.35)"
        />
      ))}
    </g>
  );
}

function HubBeacon({ hub, active, showLabel }) {
  const color = toneColor(hub.tone);
  const isHq = hub.tone === "hq";
  const baseR = isHq ? 5.5 : 3.6;

  return (
    <g>
      {(active || isHq) && (
        <motion.circle
          cx={hub.x}
          cy={hub.y}
          r={isHq ? 16 : 12}
          fill={color}
          animate={{ opacity: active ? [0.12, 0.28, 0.12] : [0.08, 0.16, 0.08] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <motion.circle
        cx={hub.x}
        cy={hub.y}
        r={active ? baseR + 1.2 : baseR}
        fill={color}
        animate={{
          opacity: active || isHq ? 1 : 0.45,
          scale: active ? [1, 1.15, 1] : 1,
        }}
        transition={{
          duration: active ? 1.5 : 0.3,
          repeat: active ? Infinity : 0,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
      />
      {isHq ? (
        <circle cx={hub.x} cy={hub.y} r="2.2" fill="#08172B" />
      ) : null}

      {showLabel ? (
        <g>
          <rect
            x={hub.x - 28}
            y={hub.y - 24}
            width={56}
            height={14}
            rx="4"
            fill="rgba(8,23,43,0.88)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          <text
            x={hub.x}
            y={hub.y - 14}
            textAnchor="middle"
            fill="rgba(255,255,255,0.92)"
            fontSize="7"
            fontFamily="system-ui, sans-serif"
            fontWeight="600"
          >
            {hub.label}
          </text>
        </g>
      ) : null}
    </g>
  );
}

export default function ReachUsMapVisual({ activeRegion = "corporateHQ" }) {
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
          className="pointer-events-none absolute -right-10 -top-8 h-28 w-28 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mb-1 flex items-center justify-between gap-2 sm:mb-1.5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-soft/90 sm:text-[10px]">
            Hub network
          </p>
          <div className="flex items-center gap-2 text-[8px] uppercase tracking-[0.12em] text-white/40 sm:text-[9px]">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" /> HQ
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> India
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300" /> Global
            </span>
          </div>
        </div>

        <div className="relative min-h-0 flex-1">
          <svg
            viewBox="0 0 480 190"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Animated global locations and hub network map"
          >
            <defs>
              <linearGradient id="reachArc" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e0e666" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.75" />
              </linearGradient>
              <linearGradient id="reachArcGlobal" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#e0e666" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            <rect
              x="16"
              y="10"
              width="448"
              height="170"
              rx="14"
              fill="rgba(0,0,0,0.2)"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            <DottedWorld />

            {/* Connection arcs */}
            {ARCS.map((arc) => {
              const strong =
                activeRegion === arc.region || activeRegion === "corporateHQ";
              return (
                <g key={arc.id}>
                  <path
                    d={arc.d}
                    fill="none"
                    stroke={
                      arc.region === "global"
                        ? "url(#reachArcGlobal)"
                        : "url(#reachArc)"
                    }
                    strokeWidth={strong ? 1.8 : 1.1}
                    strokeLinecap="round"
                    opacity={strong ? 0.95 : 0.14}
                  />
                  {strong ? (
                    <circle r="2.8" fill="#e0e666">
                      <animate
                        attributeName="opacity"
                        values="0.2;1;0.2"
                        dur="1.6s"
                        repeatCount="indefinite"
                      />
                      <animateMotion
                        dur="2s"
                        repeatCount="indefinite"
                        path={arc.d}
                      />
                    </circle>
                  ) : null}
                  {strong ? (
                    <motion.path
                      d={arc.d}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: [0, 1, 0], opacity: [0.15, 0.55, 0.15] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  ) : null}
                </g>
              );
            })}

            {HUBS.map((hub) => {
              const active =
                hub.region === activeRegion ||
                (activeRegion === "corporateHQ" && hub.tone !== "global");
              const showLabel = hub.region === activeRegion;
              return (
                <HubBeacon
                  key={hub.id}
                  hub={hub}
                  active={active || hub.id === "pune"}
                  showLabel={showLabel}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
