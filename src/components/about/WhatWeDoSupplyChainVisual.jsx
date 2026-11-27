"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const CYCLE_MS = 3500;

const STAGES = [
  { id: 0, label: "Origin Sourcing", short: "Origin" },
  { id: 1, label: "Economies of Scale", short: "Scale" },
  { id: 2, label: "Global Logistics", short: "Logistics" },
];

const SOURCES = [
  { x: 48, y: 42 },
  { x: 42, y: 78 },
  { x: 52, y: 114 },
  { x: 70, y: 148 },
];

const DEMANDS = [
  { x: 420, y: 48 },
  { x: 430, y: 88 },
  { x: 418, y: 128 },
  { x: 400, y: 160 },
];

const HUB = { x: 160, y: 95 };
const CORE = { x: 250, y: 95 };

function StageIcon({ id, className = "h-3.5 w-3.5" }) {
  if (id === 0) {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
        <circle cx="4" cy="5" r="1.6" fill="currentColor" />
        <circle cx="4" cy="11" r="1.6" fill="currentColor" />
        <circle cx="10" cy="8" r="2" fill="currentColor" opacity="0.85" />
        <path d="M5.5 5.5 8.2 7.2M5.5 10.5 8.2 8.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 1) {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
        <rect x="3" y="3" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 5.5v5M5.5 8h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M2.5 8h6l2.5-2.5H14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="5" cy="11.5" r="1.3" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="11.5" cy="11.5" r="1.3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default function WhatWeDoSupplyChainVisual() {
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
          className="pointer-events-none absolute -right-10 -top-8 h-28 w-28 rounded-full bg-emerald-400/10 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden
        />

        <div className="relative mb-1 flex items-center justify-between gap-2 sm:mb-1.5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-accent-soft/90 sm:text-[10px]">
            Value chain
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
            viewBox="0 0 460 190"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Animated end-to-end global supply chain visualizer"
          >
            <defs>
              <linearGradient id="scFlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#e0e666" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.9" />
              </linearGradient>
              <radialGradient id="scCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#e0e666" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#34d399" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#071526" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect
              x="14"
              y="10"
              width="432"
              height="168"
              rx="14"
              fill="rgba(0,0,0,0.2)"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            {/* Stage 0: Origin sourcing → aggregation hub */}
            <g opacity={activeStage === 0 ? 1 : 0.28}>
              {SOURCES.map((src, i) => {
                const path = `M${src.x} ${src.y} C${src.x + 40} ${src.y}, ${HUB.x - 40} ${HUB.y}, ${HUB.x} ${HUB.y}`;
                return (
                  <g key={`src-${i}`}>
                    <path
                      d={path}
                      fill="none"
                      stroke="#34d399"
                      strokeWidth={activeStage === 0 ? 1.6 : 1.1}
                      strokeLinecap="round"
                      opacity={activeStage === 0 ? 0.85 : 0.45}
                    />
                    {activeStage === 0 ? (
                      <circle r="2.6" fill="#34d399">
                        <animate
                          attributeName="opacity"
                          values="0.2;1;0.2"
                          dur="1.8s"
                          repeatCount="indefinite"
                          begin={`${i * 0.25}s`}
                        />
                        <animateMotion
                          dur="2s"
                          repeatCount="indefinite"
                          begin={`${i * 0.25}s`}
                          path={path}
                        />
                      </circle>
                    ) : null}
                    <motion.circle
                      cx={src.x}
                      cy={src.y}
                      r="7"
                      fill="rgba(8,23,43,0.9)"
                      stroke="#34d399"
                      strokeWidth="1.4"
                      animate={{
                        opacity: activeStage === 0 ? [0.7, 1, 0.7] : 0.5,
                        scale: activeStage === 0 ? [1, 1.12, 1] : 1,
                      }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                      style={{ transformOrigin: `${src.x}px ${src.y}px` }}
                    />
                    <circle cx={src.x} cy={src.y} r="2.4" fill="#34d399" />
                  </g>
                );
              })}
              <motion.rect
                x={HUB.x - 16}
                y={HUB.y - 16}
                width="32"
                height="32"
                rx="8"
                fill="rgba(224,230,102,0.1)"
                stroke="#e0e666"
                strokeWidth="1.5"
                animate={{
                  opacity: activeStage === 0 ? [0.65, 1, 0.65] : 0.4,
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <circle cx={HUB.x} cy={HUB.y} r="4" fill="#e0e666" />
            </g>

            {/* Stage 1: Processing core */}
            <g opacity={activeStage === 1 ? 1 : activeStage === 0 ? 0.45 : 0.3}>
              <path
                d={`M${HUB.x + 16} ${HUB.y} H${CORE.x - 28}`}
                fill="none"
                stroke="url(#scFlow)"
                strokeWidth="1.5"
                opacity={activeStage === 1 ? 0.9 : 0.35}
              />
              <circle cx={CORE.x} cy={CORE.y} r="40" fill="url(#scCoreGlow)" />
              <motion.circle
                cx={CORE.x}
                cy={CORE.y}
                r="26"
                fill="rgba(7,21,38,0.92)"
                stroke="#e0e666"
                strokeWidth="1.6"
                animate={{
                  opacity: activeStage === 1 ? [0.75, 1, 0.75] : 0.55,
                }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                cx={CORE.x}
                cy={CORE.y}
                r="34"
                fill="none"
                stroke="#34d399"
                strokeWidth="1"
                strokeDasharray="4 5"
                animate={{ rotate: activeStage === 1 ? 360 : 0 }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ transformOrigin: `${CORE.x}px ${CORE.y}px` }}
              />
              {/* Geometric engine */}
              <motion.path
                d={`M${CORE.x} ${CORE.y - 10} L${CORE.x + 9} ${CORE.y + 5} H${CORE.x - 9} Z`}
                fill="none"
                stroke="#e0e666"
                strokeWidth="1.3"
                strokeLinejoin="round"
                animate={{
                  opacity: activeStage === 1 ? [0.55, 1, 0.55] : 0.45,
                }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <circle cx={CORE.x} cy={CORE.y + 1} r="2.2" fill="#34d399" />

              {activeStage === 1 ? (
                <>
                  <circle r="2.5" fill="#34d399">
                    <animateMotion
                      dur="1.6s"
                      repeatCount="indefinite"
                      path={`M${HUB.x + 16} ${HUB.y} H${CORE.x - 28}`}
                    />
                  </circle>
                  {[0, 1, 2].map((i) => (
                    <motion.circle
                      key={`out-${i}`}
                      cx={CORE.x + 28}
                      cy={CORE.y - 12 + i * 12}
                      r="2.4"
                      fill="#e0e666"
                      animate={{
                        cx: [CORE.x + 28, CORE.x + 55],
                        opacity: [0.2, 1, 0.2],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.25,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </>
              ) : null}
            </g>

            {/* Stage 2: Global distribution */}
            <g opacity={activeStage === 2 ? 1 : 0.28}>
              {DEMANDS.map((dst, i) => {
                const path = `M${CORE.x + 28} ${CORE.y} C${CORE.x + 70} ${CORE.y}, ${dst.x - 40} ${dst.y}, ${dst.x} ${dst.y}`;
                return (
                  <g key={`dst-${i}`}>
                    <path
                      d={path}
                      fill="none"
                      stroke="#7dd3fc"
                      strokeWidth={activeStage === 2 ? 1.6 : 1.1}
                      strokeLinecap="round"
                      opacity={activeStage === 2 ? 0.85 : 0.4}
                    />
                    {activeStage === 2 ? (
                      <circle r="2.6" fill="#7dd3fc">
                        <animate
                          attributeName="opacity"
                          values="0.2;1;0.2"
                          dur="1.8s"
                          repeatCount="indefinite"
                          begin={`${i * 0.2}s`}
                        />
                        <animateMotion
                          dur="2s"
                          repeatCount="indefinite"
                          begin={`${i * 0.2}s`}
                          path={path}
                        />
                      </circle>
                    ) : null}
                    <motion.circle
                      cx={dst.x}
                      cy={dst.y}
                      r="8"
                      fill="rgba(8,23,43,0.9)"
                      stroke="#7dd3fc"
                      strokeWidth="1.4"
                      animate={{
                        opacity: activeStage === 2 ? [0.7, 1, 0.7] : 0.45,
                        scale: activeStage === 2 ? [1, 1.1, 1] : 1,
                      }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        delay: i * 0.15,
                      }}
                      style={{ transformOrigin: `${dst.x}px ${dst.y}px` }}
                    />
                    <circle cx={dst.x} cy={dst.y} r="2.4" fill="#e0e666" />
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <div
          role="tablist"
          aria-label="Supply chain stages"
          className="relative mt-1.5 grid shrink-0 grid-cols-3 gap-1 sm:mt-2 sm:gap-1.5"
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
                  isActive ? "text-[#071526]" : "text-white/50 hover:text-white/80"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="what-we-do-stage-pill"
                    className="absolute inset-0 rounded-lg bg-accent-soft sm:rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">
                  <StageIcon id={stage.id} className="mx-auto h-3 w-3 sm:h-3.5 sm:w-3.5" />
                </span>
                <span className="relative z-10 text-[7px] font-semibold uppercase tracking-[0.06em] sm:text-[8px] sm:tracking-[0.1em]">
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
