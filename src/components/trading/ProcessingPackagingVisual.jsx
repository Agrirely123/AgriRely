"use client";

import { motion } from "framer-motion";

const STAGES = [
  { id: 0, label: "Clean", x: 78 },
  { id: 1, label: "Grade", x: 240 },
  { id: 2, label: "Seal", x: 402 },
];

const RAW_PARTICLES = [
  { id: "r1", y: 108, delay: 0, impure: false },
  { id: "r2", y: 118, delay: 0.55, impure: true },
  { id: "r3", y: 102, delay: 1.1, impure: false },
  { id: "r4", y: 124, delay: 1.65, impure: true },
  { id: "r5", y: 112, delay: 2.2, impure: false },
];

const GRADE_ORBS = [
  { id: "g1", lane: 0, color: "#34d399", delay: 0.2 },
  { id: "g2", lane: 1, color: "#fbbf24", delay: 0.85 },
  { id: "g3", lane: 0, color: "#34d399", delay: 1.5 },
  { id: "g4", lane: 1, color: "#fbbf24", delay: 2.15 },
];

const PACKAGES = [
  { id: "p1", delay: 0.3 },
  { id: "p2", delay: 1.4 },
  { id: "p3", delay: 2.5 },
];

function StageChamber({ x, label, active, index }) {
  const glow =
    index === 0
      ? "rgba(52,211,153,0.55)"
      : index === 1
        ? "rgba(251,191,36,0.5)"
        : "rgba(125,211,252,0.5)";
  const stroke = active
    ? index === 0
      ? "#34d399"
      : index === 1
        ? "#fbbf24"
        : "#7dd3fc"
    : "rgba(255,255,255,0.22)";

  return (
    <g>
      {active ? (
        <motion.rect
          x={x - 46}
          y={48}
          width={92}
          height={96}
          rx={14}
          fill={glow}
          animate={{ opacity: [0.12, 0.28, 0.12] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
      <motion.rect
        x={x - 42}
        y={52}
        width={84}
        height={88}
        rx={12}
        fill={active ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.03)"}
        stroke={stroke}
        strokeWidth={active ? 1.6 : 1}
        animate={{ opacity: active ? 1 : 0.85 }}
        transition={{ duration: 0.35 }}
      />
      <motion.rect
        x={x - 34}
        y={60}
        width={68}
        height={52}
        rx={8}
        fill="rgba(7,21,38,0.55)"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth={1}
        animate={{ opacity: active ? 1 : 0.7 }}
      />
      {/* Minimal stage icon */}
      {index === 0 ? (
        <g opacity={active ? 1 : 0.55}>
          <circle cx={x - 10} cy={78} r={4} fill="#34d399" opacity={0.9} />
          <circle cx={x + 8} cy={86} r={3} fill="rgba(255,255,255,0.35)" />
          <path
            d={`M${x - 18} 96 H${x + 18}`}
            stroke="#34d399"
            strokeWidth={1.2}
            strokeLinecap="round"
            opacity={0.7}
          />
        </g>
      ) : null}
      {index === 1 ? (
        <g opacity={active ? 1 : 0.55}>
          <rect x={x - 16} y={70} width={10} height={28} rx={2} fill="#fbbf24" opacity={0.85} />
          <rect x={x - 2} y={74} width={10} height={24} rx={2} fill="#34d399" opacity={0.85} />
          <rect x={x + 12} y={78} width={10} height={20} rx={2} fill="#fbbf24" opacity={0.65} />
        </g>
      ) : null}
      {index === 2 ? (
        <g opacity={active ? 1 : 0.55}>
          <rect
            x={x - 14}
            y={72}
            width={28}
            height={22}
            rx={3}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth={1.4}
          />
          <path
            d={`M${x - 8} 72 V${68} H${x + 8} V${72}`}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
          <circle cx={x} cy={83} r={2.2} fill="#7dd3fc" />
        </g>
      ) : null}
      <text
        x={x}
        y={154}
        textAnchor="middle"
        fill={active ? "rgba(224,230,102,0.95)" : "rgba(255,255,255,0.45)"}
        fontSize={9}
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.12em"
        style={{ textTransform: "uppercase" }}
      >
        {label}
      </text>
      {active ? (
        <motion.circle
          cx={x}
          cy={48}
          r={3}
          fill={stroke}
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.85, 1.25, 0.85] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
    </g>
  );
}

function ConveyorBelt() {
  return (
    <g>
      <rect
        x={18}
        y={118}
        width={444}
        height={10}
        rx={5}
        fill="rgba(255,255,255,0.06)"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth={1}
      />
      <rect x={20} y={121} width={440} height={4} rx={2} fill="rgba(127,195,80,0.18)" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <motion.rect
          key={i}
          y={121.5}
          width={28}
          height={3}
          rx={1}
          fill="rgba(224,230,102,0.35)"
          initial={{ x: 22 + i * 42 }}
          animate={{ x: [22 + i * 42, 22 + i * 42 + 42] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "linear",
            delay: 0,
          }}
          style={{ opacity: 0.55 }}
        />
      ))}
      {/* Track connectors between chambers */}
      <path
        d="M120 100 H198"
        stroke="rgba(52,211,153,0.35)"
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />
      <path
        d="M282 100 H360"
        stroke="rgba(251,191,36,0.35)"
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />
      <motion.circle
        r={2.5}
        fill="#34d399"
        animate={{ cx: [120, 198], opacity: [0.2, 1, 0.2] }}
        cy={100}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.circle
        r={2.5}
        fill="#fbbf24"
        animate={{ cx: [282, 360], opacity: [0.2, 1, 0.2] }}
        cy={100}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      />
    </g>
  );
}

function Stage1Particles({ active }) {
  return (
    <g>
      {/* Optical scanner beam */}
      <motion.rect
        x={70}
        y={62}
        width={3}
        height={48}
        rx={1.5}
        fill="#34d399"
        animate={{
          opacity: active ? [0.25, 0.95, 0.25] : [0.15, 0.4, 0.15],
          x: [68, 86, 68],
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        style={{ filter: "drop-shadow(0 0 6px rgba(52,211,153,0.8))" }}
      />
      {RAW_PARTICLES.map((p) =>
        p.impure ? (
          <motion.circle
            key={p.id}
            r={3.2}
            fill="rgba(248,113,113,0.75)"
            initial={{ cx: 8, cy: p.y, opacity: 0 }}
            animate={{
              cx: [8, 55, 78, 78],
              cy: [p.y, p.y, p.y + 4, p.y + 42],
              opacity: [0, 0.85, 0.7, 0],
            }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
              times: [0, 0.35, 0.55, 1],
            }}
          />
        ) : (
          <motion.circle
            key={p.id}
            r={3.8}
            fill="#34d399"
            initial={{ cx: 8, cy: p.y, opacity: 0 }}
            animate={{
              cx: [8, 78, 140, 198],
              cy: [p.y, p.y, 110, 110],
              opacity: [0, 1, 1, 0.85],
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
              times: [0, 0.3, 0.65, 1],
            }}
            style={{ filter: "drop-shadow(0 0 5px rgba(52,211,153,0.7))" }}
          />
        )
      )}
    </g>
  );
}

function Stage2Sorting({ active }) {
  const laneY = [98, 118];
  return (
    <g>
      {/* Multi-lane gate */}
      <rect
        x={228}
        y={88}
        width={24}
        height={40}
        rx={3}
        fill="rgba(251,191,36,0.08)"
        stroke={active ? "rgba(251,191,36,0.55)" : "rgba(255,255,255,0.15)"}
        strokeWidth={1}
      />
      <line x1={240} y1={90} x2={240} y2={126} stroke="rgba(255,255,255,0.2)" strokeWidth={1} />
      {GRADE_ORBS.map((o) => (
        <motion.circle
          key={o.id}
          r={3.5}
          fill={o.color}
          initial={{ cx: 200, cy: 110, opacity: 0 }}
          animate={{
            cx: [200, 240, 280, 340],
            cy: [110, laneY[o.lane], laneY[o.lane], laneY[o.lane]],
            opacity: [0, 1, 1, 0.9],
          }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: o.delay,
            times: [0, 0.3, 0.55, 1],
          }}
          style={{
            filter: `drop-shadow(0 0 4px ${o.color})`,
          }}
        />
      ))}
    </g>
  );
}

function Stage3Packages({ active }) {
  return (
    <g>
      {/* Sealing chamber glow */}
      <motion.rect
        x={380}
        y={68}
        width={44}
        height={40}
        rx={6}
        fill="rgba(125,211,252,0.06)"
        animate={{
          opacity: active ? [0.4, 1, 0.4] : 0.35,
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
      {PACKAGES.map((pkg) => (
        <motion.g
          key={pkg.id}
          initial={{ opacity: 0 }}
          animate={{
            x: [360, 402, 450, 478],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: pkg.delay,
            times: [0, 0.28, 0.7, 1],
          }}
        >
          <rect
            y={104}
            width={16}
            height={14}
            rx={2.5}
            fill="rgba(125,211,252,0.2)"
            stroke="#7dd3fc"
            strokeWidth={1.2}
            style={{ filter: "drop-shadow(0 0 6px rgba(125,211,252,0.55))" }}
          />
          <path
            d="M3 104 V100 H13 V104"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth={1.1}
            strokeLinejoin="round"
          />
          <circle cx={8} cy={111} r={1.6} fill="#e0e666" />
        </motion.g>
      ))}
    </g>
  );
}

export default function ProcessingPackagingVisual({ activeStage = 0 }) {
  return (
    <motion.div
      className="relative h-full w-full min-h-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#071526]/85 p-4 shadow-2xl backdrop-blur-md sm:p-5 lg:p-6">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mb-1 flex items-center justify-between gap-2 sm:mb-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-accent-soft/90 sm:text-[10px]">
            Live pipeline
          </p>
          <div className="flex items-center gap-1.5">
            {STAGES.map((s) => (
              <span
                key={s.id}
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  activeStage === s.id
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
            viewBox="0 0 480 168"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Animated processing and packaging conveyor pipeline"
          >
            <defs>
              <linearGradient id="pipeGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.15" />
                <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.15" />
              </linearGradient>
            </defs>

            <rect
              x={12}
              y={40}
              width={456}
              height={108}
              rx={14}
              fill="url(#pipeGlow)"
              opacity={0.55}
            />

            <ConveyorBelt />

            {STAGES.map((stage) => (
              <StageChamber
                key={stage.id}
                x={stage.x}
                label={stage.label}
                index={stage.id}
                active={activeStage === stage.id}
              />
            ))}

            <Stage1Particles active={activeStage === 0} />
            <Stage2Sorting active={activeStage === 1} />
            <Stage3Packages active={activeStage === 2} />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
