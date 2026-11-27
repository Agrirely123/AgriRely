"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Cpu,
  Droplets,
  Plane,
  Radio,
  Sprout,
  TrendingUp,
} from "lucide-react";

const SENSOR_NODES = [
  { cx: 52, cy: 58, delay: 0 },
  { cx: 118, cy: 42, delay: 0.45 },
  { cx: 168, cy: 78, delay: 0.9 },
  { cx: 96, cy: 108, delay: 1.35 },
];

const TELEMETRY_CARDS = [
  {
    id: "soil",
    title: "AI & Soil Sensors",
    subtitle: "Real-time Soil & Nutrient Telemetry",
    icon: Sprout,
    accent: "text-emerald-300",
    delay: 0.05,
    floatDelay: 0,
    type: "progress",
  },
  {
    id: "drone",
    title: "Drone Surveillance",
    subtitle: "Aerial Multispectral Crop Scan",
    icon: Plane,
    accent: "text-cyan-300",
    delay: 0.15,
    floatDelay: 0.7,
    type: "status",
  },
  {
    id: "automation",
    title: "Smart Automation",
    subtitle: "Precision Water & Input Control",
    icon: Droplets,
    accent: "text-sky-300",
    delay: 0.25,
    floatDelay: 1.4,
    type: "toggle",
  },
  {
    id: "insights",
    title: "Data-Driven Insights",
    subtitle: "Predictive Yield Optimization",
    icon: TrendingUp,
    accent: "text-lime-300",
    delay: 0.35,
    floatDelay: 2.1,
    type: "chart",
  },
];

const springIn = {
  type: "spring",
  stiffness: 260,
  damping: 22,
};

function CardVisual({ type }) {
  if (type === "progress") {
    return (
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300"
          initial={{ width: "18%" }}
          animate={{ width: ["28%", "86%", "52%", "78%", "28%"] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    );
  }

  if (type === "status") {
    return (
      <div className="mt-2.5 flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-emerald-200/90">
          Live Scan
        </span>
      </div>
    );
  }

  if (type === "toggle") {
    return (
      <div className="mt-2.5 flex items-center gap-2.5">
        <motion.div
          className="relative h-5 w-9 rounded-full border border-emerald-300/40 bg-emerald-400/20"
          animate={{ boxShadow: ["0 0 0 rgba(52,211,153,0)", "0 0 12px rgba(52,211,153,0.45)", "0 0 0 rgba(52,211,153,0)"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.span
            className="absolute top-0.5 left-0.5 h-3.5 w-3.5 rounded-full bg-emerald-300 shadow"
            animate={{ x: [0, 14, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-sky-100/85">
          Auto Mode
        </span>
      </div>
    );
  }

  return (
    <svg viewBox="0 0 88 28" className="mt-2.5 h-7 w-full" aria-hidden>
      <defs>
        <linearGradient id="yieldGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <motion.path
        d="M2 22 C14 20, 18 14, 28 15 C38 16, 42 8, 52 9 C62 10, 68 5, 78 4 L86 3"
        fill="none"
        stroke="url(#yieldGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: [0.25, 1, 0.55, 1], opacity: [0.55, 1, 0.8, 1] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        cx="78"
        cy="4"
        r="2.4"
        fill="#67e8f9"
        animate={{ opacity: [0.45, 1, 0.45], scale: [0.85, 1.15, 0.85] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

function FieldCanvas() {
  return (
    <div className="relative mb-3 overflow-hidden rounded-xl border border-white/10 bg-[#061526]/55">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(52,211,153,0.18), transparent 42%), radial-gradient(circle at 80% 70%, rgba(56,189,248,0.14), transparent 40%)",
        }}
        aria-hidden
      />

      <div className="relative flex items-center justify-between px-3 pt-2.5 sm:px-3.5">
        <div className="flex items-center gap-1.5">
          <Radio className="h-3 w-3 text-cyan-300" aria-hidden />
          <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-slate-200/80 sm:text-[10px]">
            Field Grid · Sector A12
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Cpu className="h-3 w-3 text-emerald-300" aria-hidden />
          <span className="text-[9px] font-medium uppercase tracking-[0.14em] text-emerald-200/75 sm:text-[10px]">
            AI Scan Active
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 220 150"
        className="h-[118px] w-full sm:h-[132px] lg:h-[140px]"
        aria-hidden
      >
        <defs>
          <linearGradient id="scanBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
            <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="flightPath" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#34d399" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.2" />
          </linearGradient>
          <filter id="glowSoft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Precision agriculture field grid */}
        {Array.from({ length: 7 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="18"
            y1={28 + i * 16}
            x2="202"
            y2={28 + i * 16}
            stroke="rgba(148,163,184,0.18)"
            strokeWidth="0.8"
          />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={18 + i * 20.4}
            y1="28"
            x2={18 + i * 20.4}
            y2="124"
            stroke="rgba(148,163,184,0.14)"
            strokeWidth="0.8"
          />
        ))}

        {/* Crop row accents */}
        {Array.from({ length: 5 }).map((_, i) => (
          <rect
            key={`row-${i}`}
            x="22"
            y={34 + i * 18}
            width="176"
            height="3.5"
            rx="1.5"
            fill="rgba(52,211,153,0.08)"
          />
        ))}

        {/* Curved drone flight path */}
        <path
          id="droneTrajectory"
          d="M28 108 C58 88, 78 48, 112 54 C146 60, 158 96, 192 72"
          fill="none"
          stroke="url(#flightPath)"
          strokeWidth="1.6"
          strokeDasharray="4 3"
          opacity="0.85"
        />

        {/* Sweeping AI crop-scan beam */}
        <motion.g
          animate={{ y: [0, 180, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="18"
            y="28"
            width="184"
            height="10"
            fill="url(#scanBeam)"
            opacity="0.55"
            filter="url(#glowSoft)"
          />
          <line
            x1="18"
            y1="33"
            x2="202"
            y2="33"
            stroke="#67e8f9"
            strokeWidth="1.2"
            opacity="0.9"
          />
        </motion.g>

        {/* IoT ground sensor nodes */}
        {SENSOR_NODES.map((node) => (
          <g key={`${node.cx}-${node.cy}`}>
            <motion.circle
              cx={node.cx}
              cy={node.cy}
              r="8"
              fill="rgba(52,211,153,0.15)"
              animate={{ r: [6, 11, 6], opacity: [0.35, 0.7, 0.35] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: node.delay,
              }}
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="3.2"
              fill="#34d399"
              filter="url(#glowSoft)"
            />
            <circle cx={node.cx} cy={node.cy} r="1.3" fill="#ecfdf5" />
          </g>
        ))}

        {/* Moving drone marker along trajectory */}
        <g filter="url(#glowSoft)">
          <animateMotion
            dur="6.5s"
            repeatCount="indefinite"
            keyPoints="0;1;0"
            keyTimes="0;0.5;1"
            calcMode="spline"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
            path="M28 108 C58 88, 78 48, 112 54 C146 60, 158 96, 192 72"
          />
          <circle r="7" fill="rgba(103,232,249,0.22)" />
          <circle r="3.4" fill="#67e8f9" />
          <path
            d="M-5 -1.2 H5 M-2.2 -3.4 H2.2 M-2.2 3.4 H2.2"
            stroke="#0A1E38"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <div className="flex items-center justify-between px-3 pb-2.5 sm:px-3.5">
        <div className="flex items-center gap-1.5 text-[9px] text-slate-300/75 sm:text-[10px]">
          <Activity className="h-3 w-3 text-cyan-300/90" aria-hidden />
          <span>Telemetry uplink stable</span>
        </div>
        <span className="font-mono text-[9px] text-emerald-300/80 sm:text-[10px]">
          98.4% coverage
        </span>
      </div>
    </div>
  );
}

export default function AgriTechTelemetryVisual() {
  return (
    <motion.div
      className="relative w-full min-w-0"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="rounded-2xl border border-slate-200/60 bg-gradient-to-br from-[#0A1E38] via-[#102C4E] to-[#133E3B] p-3.5 shadow-2xl sm:p-5 lg:p-6">
        <div className="mb-2.5 flex items-start justify-between gap-3 sm:mb-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200/80 sm:text-[11px]">
              AgriTech Telemetry
            </p>
            <p className="mt-0.5 truncate text-sm font-semibold text-white sm:text-[15px]">
              Smart-Farm Visualization
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-emerald-200 sm:text-[10px]">
              Live
            </span>
          </div>
        </div>

        <FieldCanvas />

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          {TELEMETRY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                className="min-w-0 cursor-default rounded-xl border border-white/15 bg-white/10 p-3 text-white backdrop-blur-md sm:p-3.5"
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ ...springIn, delay: card.delay }}
                whileHover={{
                  y: -4,
                  borderColor: "rgba(52, 211, 153, 0.5)",
                  backgroundColor: "rgba(255,255,255,0.14)",
                }}
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: card.floatDelay,
                  }}
                >
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10">
                      <Icon className={`h-3.5 w-3.5 ${card.accent}`} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold leading-snug tracking-tight sm:text-xs">
                        {card.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-[9px] leading-snug text-slate-200/75 sm:text-[10px]">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                  <CardVisual type={card.type} />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
