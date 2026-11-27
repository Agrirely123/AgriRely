"use client";

import { useEffect, useRef, useState } from "react";
import ReadMoreText from "@/components/ui/ReadMoreText";
import ProcessingPackagingVisual from "@/components/trading/ProcessingPackagingVisual";
import { tradingContent } from "@/data/tradingContent";

const delays = ["delay-1", "delay-2", "delay-3"];
const STAGE_COUNT = 3;
const CYCLE_MS = 3000;

export default function ProcessingPackagingSection({ data }) {
  const { heading, description, processingServices, packagingSolutions } =
    data ?? tradingContent.processingPackaging;

  const [activeStage, setActiveStage] = useState(0);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (hoveringRef.current) return;
      setActiveStage((prev) => (prev + 1) % STAGE_COUNT);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  const handleCardEnter = (index) => {
    hoveringRef.current = true;
    setActiveStage(index);
  };

  const handleCardLeave = () => {
    hoveringRef.current = false;
  };

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,#14233a_0%,#1a3f73_38%,#4f86c6_72%,#7fc350_100%)] text-white">
      <div
        className="pointer-events-none absolute -right-20 top-0 h-56 w-56 rounded-full bg-accent-soft/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-sky/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(224,230,102,0.12),transparent_45%)]"
        aria-hidden
      />

      <div className="relative px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="animate-fade-up grid items-center gap-5 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-soft sm:text-xs">
                Value addition
              </p>
              <h2 className="mt-2 font-display text-[1.85rem] leading-[0.95] tracking-tight sm:mt-2.5 sm:text-4xl lg:text-[2.9rem]">
                {heading}
              </h2>
              <div
                className="animate-draw-line mt-3.5 h-[3px] w-14 bg-gradient-to-r from-accent-soft via-accent to-transparent sm:mt-4 sm:w-16"
                aria-hidden
              />
              <ReadMoreText
                text={description}
                wordLimit={22}
                tone="light"
                className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-5 sm:text-base"
              />
            </div>

            <div className="relative aspect-[16/10] w-full min-h-[11.5rem] overflow-hidden sm:aspect-[16/9] sm:min-h-0 lg:aspect-auto lg:h-[14.5rem] lg:max-h-[14.5rem]">
              <div className="absolute inset-0">
                <ProcessingPackagingVisual activeStage={activeStage} />
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12">
            <div className="animate-fade-up delay-1 border-t border-white/15 pt-6 sm:pt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
                Processing services
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-4">
              {processingServices.map((item, index) => {
                const isActive = activeStage === index;

                return (
                  <article
                    key={item.title}
                    onMouseEnter={() => handleCardEnter(index)}
                    onMouseLeave={handleCardLeave}
                    onFocus={() => handleCardEnter(index)}
                    onBlur={handleCardLeave}
                    tabIndex={0}
                    className={`animate-fade-up group relative overflow-hidden rounded-xl border bg-white/[0.06] p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-accent-soft/55 hover:bg-[linear-gradient(155deg,rgba(224,230,102,0.22)_0%,rgba(127,195,80,0.14)_45%,rgba(255,255,255,0.06)_100%)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft/40 sm:rounded-2xl sm:p-6 ${
                      delays[index] || ""
                    } ${
                      isActive
                        ? "border-accent-soft/55 shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
                        : "border-white/12"
                    }`}
                  >
                    <div
                      className={`absolute inset-y-0 left-0 bg-gradient-to-b from-accent-soft via-accent to-transparent transition-all duration-500 ${
                        isActive ? "w-[3px]" : "w-0 group-hover:w-[3px]"
                      }`}
                      aria-hidden
                    />
                    <h3
                      className={`relative font-display text-lg tracking-tight transition duration-500 sm:text-xl ${
                        isActive
                          ? "text-accent-soft"
                          : "group-hover:text-accent-soft"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <div
                      className={`relative mt-2.5 h-px origin-left transition-all duration-500 ${
                        isActive
                          ? "w-14 bg-accent-soft"
                          : "w-8 bg-white/25 group-hover:w-14 group-hover:bg-accent-soft"
                      }`}
                      aria-hidden
                    />
                    <p
                      className={`relative mt-3 text-sm leading-relaxed transition duration-500 ${
                        isActive
                          ? "text-white/90"
                          : "text-white/65 group-hover:text-white/90"
                      }`}
                    >
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12">
            <div className="animate-fade-up delay-2 border-t border-white/15 pt-6 sm:pt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
                Packaging solutions
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-4">
              {packagingSolutions.map((item, index) => (
                <article
                  key={item.title}
                  className={`animate-fade-up group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:bg-[linear-gradient(145deg,rgba(127,195,80,0.18)_0%,rgba(79,134,198,0.12)_55%,rgba(255,255,255,0.04)_100%)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.25)] sm:rounded-2xl sm:p-6 ${
                    delays[index] || ""
                  }`}
                >
                  <div
                    className="absolute inset-y-0 left-0 w-0 bg-gradient-to-b from-accent via-accent-soft to-brand transition-all duration-500 group-hover:w-[3px]"
                    aria-hidden
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg tracking-tight transition duration-500 group-hover:text-accent-soft sm:text-xl">
                      {item.title}
                    </h3>
                    <span
                      className="mt-1 text-sm text-white/20 transition duration-500 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                  <div
                    className="relative mt-2.5 h-px w-8 origin-left bg-white/25 transition-all duration-500 group-hover:w-14 group-hover:bg-accent"
                    aria-hidden
                  />
                  <p className="relative mt-3 text-sm leading-relaxed text-white/60 transition duration-500 group-hover:text-white/85">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
