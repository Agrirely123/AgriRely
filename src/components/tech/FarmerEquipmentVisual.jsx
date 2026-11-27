"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STAGES = [
  { id: 0, label: "Land Prep", short: "Prep" },
  { id: 1, label: "Planting", short: "Plant" },
  { id: 2, label: "Crop Care", short: "Care" },
  { id: 3, label: "Harvesting", short: "Harvest" },
];

const CYCLE_MS = 3500;
const ROW_YS = [42, 58, 74, 90, 106];
const FIELD = { x: 28, y: 28, w: 424, h: 96 };

function FieldRows({ stage }) {
  return (
    <g>
      {ROW_YS.map((y, i) => (
        <g key={y}>
          <path
            d={`M${FIELD.x} ${y} H${FIELD.x + FIELD.w}`}
            stroke={
              stage >= 3
                ? "rgba(251,191,36,0.28)"
                : stage >= 1
                  ? "rgba(52,211,153,0.22)"
                  : "rgba(255,255,255,0.12)"
            }
            strokeWidth={1.2}
            strokeLinecap="round"
          />
          {/* Furrow texture */}
          <path
            d={`M${FIELD.x} ${y + 4} H${FIELD.x + FIELD.w}`}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={0.8}
            strokeDasharray={`${6 + (i % 3)} ${5 + (i % 2)}`}
          />
        </g>
      ))}
    </g>
  );
}

function LandPrepLayer() {
  return (
    <g>
      {/* Tilling / rotavator wave */}
      <motion.g
        animate={{ x: [0, 380, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <linearGradient id="tillGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0" />
            <stop offset="45%" stopColor="#fbbf24" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect
          x={FIELD.x}
          y={FIELD.y + 4}
          width={36}
          height={FIELD.h - 8}
          fill="url(#tillGlow)"
          opacity={0.85}
        />
        {ROW_YS.map((y) => (
          <g key={`blade-${y}`}>
            <motion.path
              d={`M${FIELD.x + 8} ${y - 5} Q${FIELD.x + 18} ${y} ${FIELD.x + 8} ${y + 5}`}
              fill="none"
              stroke="#fbbf24"
              strokeWidth={1.6}
              strokeLinecap="round"
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx={FIELD.x + 18} cy={y} r={2.2} fill="#fcd34d">
              <animate
                attributeName="opacity"
                values="0.4;1;0.4"
                dur="0.8s"
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
      </motion.g>
      {/* Soil ripple trails */}
      {ROW_YS.map((y, i) => (
        <motion.circle
          key={`ripple-${y}`}
          cy={y}
          r={2}
          fill="#f59e0b"
          initial={{ cx: FIELD.x + 20, opacity: 0 }}
          animate={{
            cx: [FIELD.x + 40, FIELD.x + FIELD.w - 20],
            opacity: [0, 0.7, 0],
            r: [1.5, 3, 1.5],
          }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.12,
          }}
        />
      ))}
    </g>
  );
}

function PlantingLayer() {
  const seeds = ROW_YS.flatMap((y, ri) =>
    [0, 1, 2, 3, 4, 5, 6].map((ci) => ({
      id: `s-${ri}-${ci}`,
      x: FIELD.x + 28 + ci * 56,
      y,
      delay: ri * 0.08 + ci * 0.18,
    }))
  );

  return (
    <g>
      {/* Seed drill marker */}
      <motion.g
        animate={{ x: [0, 360] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "linear" }}
      >
        <rect
          x={FIELD.x}
          y={FIELD.y + 6}
          width={14}
          height={FIELD.h - 12}
          rx={3}
          fill="rgba(52,211,153,0.12)"
          stroke="#34d399"
          strokeWidth={1}
        />
        {ROW_YS.map((y) => (
          <circle key={`drill-${y}`} cx={FIELD.x + 7} cy={y} r={2.5} fill="#34d399" />
        ))}
      </motion.g>

      {seeds.map((seed) => (
        <g key={seed.id}>
          <motion.circle
            cx={seed.x}
            cy={seed.y}
            r={2.4}
            fill="#34d399"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 1, 1], scale: [0.4, 1.15, 1] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: seed.delay,
              ease: "easeOut",
              repeatDelay: 1.2,
            }}
            style={{ filter: "drop-shadow(0 0 4px rgba(52,211,153,0.7))" }}
          />
          {/* Tiny sprout */}
          <motion.path
            d={`M${seed.x} ${seed.y - 2} Q${seed.x - 3} ${seed.y - 9} ${seed.x + 1} ${seed.y - 12}`}
            fill="none"
            stroke="#6ee7b7"
            strokeWidth={1.1}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0.9] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: seed.delay + 0.45,
              ease: "easeOut",
              repeatDelay: 1.2,
            }}
          />
        </g>
      ))}
    </g>
  );
}

function CropCareLayer() {
  return (
    <g>
      {/* Standing crop dots */}
      {ROW_YS.map((y, ri) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((ci) => (
          <circle
            key={`crop-${ri}-${ci}`}
            cx={FIELD.x + 24 + ci * 50}
            cy={y}
            r={2.2}
            fill="#34d399"
            opacity={0.55 + (ci % 3) * 0.1}
          />
        ))
      )}

      {/* Aerial path hint */}
      <path
        d={`M${FIELD.x + 20} 48 C 140 22, 280 22, ${FIELD.x + FIELD.w - 30} 48`}
        fill="none"
        stroke="rgba(125,211,252,0.2)"
        strokeWidth={1}
        strokeDasharray="4 5"
      />

      {/* Drone + precision spray cone */}
      <motion.g
        animate={{ x: [0, 180, 360, 180, 0], y: [0, -18, 0, -14, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.path
          d={`M${FIELD.x + 30} 56 L${FIELD.x + 12} 98 L${FIELD.x + 48} 98 Z`}
          fill="rgba(52,211,153,0.16)"
          animate={{ opacity: [0.3, 0.75, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <rect
          x={FIELD.x + 20}
          y={46}
          width={22}
          height={9}
          rx={3}
          fill="#e0e666"
          stroke="#a3e635"
          strokeWidth={0.9}
        />
        <line
          x1={FIELD.x + 18}
          y1={48}
          x2={FIELD.x + 14}
          y2={44}
          stroke="#7dd3fc"
          strokeWidth={1.2}
          strokeLinecap="round"
        />
        <line
          x1={FIELD.x + 44}
          y1={48}
          x2={FIELD.x + 48}
          y2={44}
          stroke="#7dd3fc"
          strokeWidth={1.2}
          strokeLinecap="round"
        />
        <circle cx={FIELD.x + 14} cy={44} r={3.2} fill="none" stroke="#7dd3fc" strokeWidth={1.1} />
        <circle cx={FIELD.x + 48} cy={44} r={3.2} fill="none" stroke="#7dd3fc" strokeWidth={1.1} />
        <motion.circle
          cx={FIELD.x + 31}
          cy={50.5}
          r={1.5}
          fill="#34d399"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      </motion.g>
    </g>
  );
}

function HarvestingLayer() {
  return (
    <g>
      {/* Golden ripe crops */}
      {ROW_YS.map((y, ri) =>
        [0, 1, 2, 3, 4, 5, 6, 7].map((ci) => (
          <motion.circle
            key={`ripe-${ri}-${ci}`}
            cx={FIELD.x + 24 + ci * 50}
            cy={y}
            r={2.4}
            fill="#fbbf24"
            animate={{ opacity: [0.45, 0.95, 0.45] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: (ri + ci) * 0.05,
              ease: "easeInOut",
            }}
          />
        ))
      )}

      {/* Combine harvester sweep */}
      <motion.g
        animate={{ x: [0, 340] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect
          x={FIELD.x}
          y={FIELD.y + 8}
          width={42}
          height={FIELD.h - 16}
          rx={6}
          fill="rgba(251,191,36,0.1)"
          stroke="#fbbf24"
          strokeWidth={1.2}
        />
        <rect
          x={FIELD.x + 6}
          y={FIELD.y + 18}
          width={20}
          height={FIELD.h - 36}
          rx={3}
          fill="rgba(251,191,36,0.25)"
        />
        {ROW_YS.map((y) => (
          <path
            key={`reel-${y}`}
            d={`M${FIELD.x + 30} ${y - 4} H${FIELD.x + 40}`}
            stroke="#fcd34d"
            strokeWidth={1.4}
            strokeLinecap="round"
          />
        ))}
      </motion.g>

      {/* Yield output bar */}
      <g>
        <rect
          x={FIELD.x}
          y={FIELD.y + FIELD.h + 4}
          width={FIELD.w}
          height={6}
          rx={3}
          fill="rgba(255,255,255,0.08)"
        />
        <motion.rect
          x={FIELD.x}
          y={FIELD.y + FIELD.h + 4}
          height={6}
          rx={3}
          fill="url(#yieldFill)"
          animate={{ width: [40, FIELD.w * 0.92, 40] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: "drop-shadow(0 0 6px rgba(251,191,36,0.45))" }}
        />
      </g>
    </g>
  );
}

function StageIcon({ id, className = "h-3.5 w-3.5" }) {
  if (id === 0) {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
        <path d="M2 11c2-3 4-5 6-5s4 2 6 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M3 8.5c1.5-1.5 3-2.5 5-2.5s3.5 1 5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      </svg>
    );
  }
  if (id === 1) {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
        <circle cx="8" cy="11" r="1.6" fill="currentColor" />
        <path d="M8 9.5V4.5M8 4.5c-1.2.2-2 .9-2.2 2M8 4.5c1.2.2 2 .9 2.2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 2) {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
        <rect x="5" y="5.5" width="6" height="3" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="4" cy="5" r="1.6" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="12" cy="5" r="1.6" stroke="currentColor" strokeWidth="1.1" />
        <path d="M8 8.5v3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <rect x="3" y="5" width="7" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 7h3v4H10" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M4.5 5V3.5M7 5V3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export default function FarmerEquipmentVisual() {
  const [activeStage, setActiveStage] = useState(0);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (hoveringRef.current) return;
      setActiveStage((prev) => (prev + 1) % STAGES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      className="relative h-full w-full min-h-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => {
        hoveringRef.current = true;
      }}
      onMouseLeave={() => {
        hoveringRef.current = false;
      }}
    >
      <div className="relative flex h-full w-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#071526]/85 p-3.5 shadow-2xl backdrop-blur-md sm:p-5 lg:p-6">
        <div
          className="pointer-events-none absolute -right-10 -top-8 h-28 w-28 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mb-1.5 flex items-center justify-between gap-2 sm:mb-2">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-accent-soft/90 sm:text-[10px]">
            Smart cultivation
          </p>
          <span className="text-[9px] uppercase tracking-[0.16em] text-white/40 sm:text-[10px]">
            {STAGES[activeStage].label}
          </span>
        </div>

        <div className="relative min-h-0 flex-1">
          <svg
            viewBox="0 0 480 148"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Animated four-stage smart cultivation and machinery visualizer"
          >
            <defs>
              <linearGradient id="fieldBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0b1d33" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#134e3a" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="yieldFill" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#e0e666" />
              </linearGradient>
              <clipPath id="fieldClip">
                <rect
                  x={FIELD.x - 4}
                  y={FIELD.y - 4}
                  width={FIELD.w + 8}
                  height={FIELD.h + 18}
                  rx={12}
                />
              </clipPath>
            </defs>

            <rect
              x={FIELD.x - 8}
              y={FIELD.y - 10}
              width={FIELD.w + 16}
              height={FIELD.h + 28}
              rx={14}
              fill="url(#fieldBg)"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={1}
            />

            <g clipPath="url(#fieldClip)">
              <FieldRows stage={activeStage} />
              <AnimatePresence mode="wait">
                <motion.g
                  key={activeStage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {activeStage === 0 ? <LandPrepLayer /> : null}
                  {activeStage === 1 ? <PlantingLayer /> : null}
                  {activeStage === 2 ? <CropCareLayer /> : null}
                  {activeStage === 3 ? <HarvestingLayer /> : null}
                </motion.g>
              </AnimatePresence>
            </g>
          </svg>
        </div>

        <div
          role="tablist"
          aria-label="Cultivation stages"
          className="relative mt-2 grid shrink-0 grid-cols-4 gap-1 sm:mt-3 sm:gap-1.5"
        >
          {STAGES.map((stage) => {
            const isActive = activeStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStage(stage.id)}
                className={`relative flex flex-col items-center gap-0.5 rounded-lg px-1 py-1.5 text-center transition sm:flex-row sm:justify-center sm:gap-1.5 sm:rounded-xl sm:px-2 sm:py-2 ${
                  isActive ? "text-brand-deep" : "text-white/55 hover:text-white/85"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="farmer-equip-stage-pill"
                    className="absolute inset-0 rounded-lg bg-accent-soft sm:rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">
                  <StageIcon id={stage.id} className="mx-auto h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>
                <span className="relative z-10 text-[8px] font-semibold uppercase tracking-[0.08em] sm:text-[9px] sm:tracking-[0.12em]">
                  <span className="sm:hidden">{stage.short}</span>
                  <span className="hidden sm:inline">{stage.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
