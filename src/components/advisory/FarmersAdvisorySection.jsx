"use client";

import { useEffect, useRef, useState } from "react";
import ReadMoreText from "@/components/ui/ReadMoreText";
import GrowerAdvisoryVisual from "@/components/advisory/GrowerAdvisoryVisual";
import { advisoryContent } from "@/data/advisoryContent";

const delays = ["delay-1", "delay-2", "delay-3", "delay-4"];
const PILLAR_COUNT = 3;
const CYCLE_MS = 3500;

export default function FarmersAdvisorySection({ data }) {
  const { heading, description, services } =
    data ?? advisoryContent.farmersAdvisory;

  const [activePillar, setActivePillar] = useState(0);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (hoveringRef.current) return;
      setActivePillar((prev) => (prev + 1) % PILLAR_COUNT);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  const handleCardEnter = (index) => {
    if (index >= PILLAR_COUNT) return;
    hoveringRef.current = true;
    setActivePillar(index);
  };

  const handleCardLeave = (index) => {
    if (index >= PILLAR_COUNT) return;
    hoveringRef.current = false;
  };

  return (
    <section className="relative overflow-hidden bg-brand-deep text-white">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-sky/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(127,195,80,0.12),transparent_50%)]"
        aria-hidden
      />

      <div className="relative px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="animate-fade-up grid items-center gap-5 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
                For growers
              </p>
              <h2 className="mt-2.5 font-display text-[1.75rem] leading-[0.95] tracking-tight sm:text-4xl lg:text-[2.6rem]">
                {heading}
              </h2>
              <div
                className="animate-draw-line mt-3.5 h-[3px] w-16 bg-gradient-to-r from-accent via-accent-soft to-transparent"
                aria-hidden
              />
              <ReadMoreText
                text={description}
                wordLimit={22}
                tone="light"
                className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:mt-5 sm:text-base"
              />
            </div>

            <div className="relative aspect-[16/10] w-full min-h-[13rem] overflow-hidden sm:aspect-[16/9] sm:min-h-0 lg:aspect-auto lg:h-[15.5rem] lg:max-h-[15.5rem]">
              <div className="absolute inset-0">
                <GrowerAdvisoryVisual activePillar={activePillar} />
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12">
            <div className="animate-fade-up delay-1 border-t border-white/15 pt-6 sm:pt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
                Farmer offerings
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {services.map((item, index) => {
                const isPillar = index < PILLAR_COUNT;
                const isActive = isPillar && activePillar === index;

                return (
                  <article
                    key={item.title}
                    onMouseEnter={() => handleCardEnter(index)}
                    onMouseLeave={() => handleCardLeave(index)}
                    onFocus={() => handleCardEnter(index)}
                    onBlur={() => handleCardLeave(index)}
                    tabIndex={isPillar ? 0 : undefined}
                    className={`animate-fade-up group relative overflow-hidden rounded-xl border bg-white/[0.03] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:bg-[linear-gradient(145deg,rgba(127,195,80,0.18)_0%,rgba(79,134,198,0.12)_55%,rgba(255,255,255,0.04)_100%)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft/40 sm:rounded-2xl sm:p-6 ${
                      delays[index % delays.length] || ""
                    } ${index === services.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""} ${
                      isActive
                        ? "border-accent/50 shadow-[0_18px_40px_rgba(0,0,0,0.25)]"
                        : "border-white/10"
                    }`}
                  >
                    <div
                      className={`absolute inset-y-0 left-0 bg-gradient-to-b from-accent via-accent-soft to-brand transition-all duration-500 ${
                        isActive ? "w-[3px]" : "w-0 group-hover:w-[3px]"
                      }`}
                      aria-hidden
                    />
                    <div
                      className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition duration-500 ${
                        isActive
                          ? "bg-accent/25"
                          : "bg-accent/0 group-hover:bg-accent/25"
                      }`}
                      aria-hidden
                    />

                    <div className="relative flex items-start justify-between gap-3">
                      <h3
                        className={`font-display text-lg tracking-tight transition duration-500 sm:text-xl ${
                          isActive
                            ? "text-accent-soft"
                            : "group-hover:text-accent-soft"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <span
                        className={`mt-1 shrink-0 text-sm transition duration-500 ${
                          isActive
                            ? "translate-x-0.5 text-accent-soft"
                            : "text-white/20 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                        }`}
                        aria-hidden
                      >
                        →
                      </span>
                    </div>
                    <div
                      className={`relative mt-2.5 h-px origin-left transition-all duration-500 ${
                        isActive
                          ? "w-14 bg-accent"
                          : "w-8 bg-white/25 group-hover:w-14 group-hover:bg-accent"
                      }`}
                      aria-hidden
                    />
                    <p
                      className={`relative mt-3 text-sm leading-relaxed transition duration-500 ${
                        isActive
                          ? "text-white/85"
                          : "text-white/60 group-hover:text-white/85"
                      }`}
                    >
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
