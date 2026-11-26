"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1600&q=80",
    alt: "Pan-India fresh agricultural harvest and farming network",
  },
  {
    src: "/images/trading/storage-distribution.jpg",
    alt: "Modern cold-chain storage and quality-checked export produce",
  },
  {
    src: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80",
    alt: "Global cargo shipping port and international logistics",
  },
];

const INTERVAL_MS = 4000;

/** Simplified trade hubs — India as origin, arcs to export destinations */
const NODES = [
  { id: "india", x: 560, y: 210, r: 5.5, primary: true },
  { id: "gulf", x: 470, y: 195, r: 3.2 },
  { id: "europe", x: 380, y: 120, r: 3.5 },
  { id: "africa", x: 420, y: 280, r: 3 },
  { id: "seasia", x: 640, y: 250, r: 3.2 },
  { id: "eastasia", x: 700, y: 160, r: 3.5 },
  { id: "americas", x: 180, y: 200, r: 3.2 },
];

const ROUTES = [
  { d: "M560 210 Q500 160 380 120", delay: "0s" },
  { d: "M560 210 Q510 200 470 195", delay: "0.4s" },
  { d: "M560 210 Q500 260 420 280", delay: "0.8s" },
  { d: "M560 210 Q600 240 640 250", delay: "1.2s" },
  { d: "M560 210 Q640 170 700 160", delay: "1.6s" },
  { d: "M560 210 Q360 140 180 200", delay: "2s" },
];

function TradeNetworkOverlay() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 800 450"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="trade-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d4e157" stopOpacity="0" />
          <stop offset="35%" stopColor="#d4e157" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#7fc350" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#94c4f0" stopOpacity="0" />
        </linearGradient>
        <filter id="trade-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {ROUTES.map((route) => (
        <path
          key={route.d}
          d={route.d}
          fill="none"
          stroke="url(#trade-arc-grad)"
          strokeWidth="1.4"
          strokeLinecap="round"
          filter="url(#trade-glow)"
          className="philosophy-trade-arc"
          style={{ animationDelay: route.delay }}
        />
      ))}

      {NODES.map((node) => (
        <g key={node.id} filter="url(#trade-glow)">
          <circle
            cx={node.x}
            cy={node.y}
            r={node.r * 2.4}
            fill={node.primary ? "#d4e157" : "#7fc350"}
            opacity="0.2"
            className="philosophy-trade-pulse"
            style={{
              transformOrigin: `${node.x}px ${node.y}px`,
              animationDelay: node.primary ? "0s" : "0.6s",
            }}
          />
          <circle
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={node.primary ? "#d4e157" : "#e8f5c8"}
            opacity={node.primary ? 0.95 : 0.8}
          />
        </g>
      ))}
    </svg>
  );
}

export default function PhilosophySupplyChainVisual() {
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const [kenBurnsOn, setKenBurnsOn] = useState(true);

  const goTo = (index) => {
    setActive(index);
    setCycle((prev) => prev + 1);
  };

  useEffect(() => {
    if (paused) return undefined;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
      setCycle((prev) => prev + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    setKenBurnsOn(false);
    const frame = window.requestAnimationFrame(() => setKenBurnsOn(true));
    return () => window.cancelAnimationFrame(frame);
  }, [active, cycle]);

  return (
    <div
      className="animate-fade-up delay-1 relative aspect-[16/9] w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Global supply chain visuals"
    >
      {SLIDES.map((slide, index) => {
        const isActive = index === active;
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!isActive}
          >
            <div
              className={`absolute inset-0 ${
                isActive && kenBurnsOn ? "philosophy-ken-burns" : ""
              } ${paused ? "philosophy-ken-burns-paused" : ""}`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
                priority={index === 0}
              />
            </div>
          </div>
        );
      })}

      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(20,35,58,0.45)_0%,rgba(20,35,58,0.2)_40%,rgba(20,35,58,0.62)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(26,63,115,0.15),transparent_55%)]"
        aria-hidden
      />

      <TradeNetworkOverlay />

      <div
        className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5"
        role="tablist"
        aria-label="Slide controls"
      >
        {SLIDES.map((slide, index) => {
          const isActive = index === active;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${index + 1}`}
              onClick={() => goTo(index)}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft/70 ${
                isActive
                  ? "w-4 bg-accent-soft"
                  : "w-1.5 bg-white/35 hover:bg-white/55"
              }`}
            />
          );
        })}
      </div>

      <div
        className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-accent-soft via-accent to-transparent"
        aria-hidden
      />
    </div>
  );
}
