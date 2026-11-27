"use client";

import { useEffect, useRef, useState } from "react";
import ReadMoreText from "@/components/ui/ReadMoreText";
import MarketAdvisoryVisual from "@/components/advisory/MarketAdvisoryVisual";
import { advisoryContent } from "@/data/advisoryContent";

const delays = ["delay-1", "delay-2", "delay-3", "delay-4"];
const OFFERING_COUNT = 5;
const CYCLE_MS = 3000;

export default function TradersBuyersAdvisorySection({ data }) {
  const content = data ?? advisoryContent;
  const { heading, description, services } = content.tradersBuyersAdvisory;
  const { closingNote } = content;

  const [activeOffering, setActiveOffering] = useState(0);
  const hoveringRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (hoveringRef.current) return;
      setActiveOffering((prev) => (prev + 1) % OFFERING_COUNT);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  const handleCardEnter = (index) => {
    hoveringRef.current = true;
    setActiveOffering(index);
  };

  const handleCardLeave = () => {
    hoveringRef.current = false;
  };

  return (
    <section className="relative overflow-hidden bg-surface">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[linear-gradient(180deg,rgba(169,223,249,0.28)_0%,transparent_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-10 top-28 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />

      <div className="relative px-5 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
        <div className="mx-auto w-full max-w-7xl">
          <div className="animate-fade-up grid items-center gap-5 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                For markets
              </p>
              <h2 className="mt-2.5 font-display text-[1.75rem] leading-[0.95] tracking-tight text-brand-deep sm:text-4xl lg:text-[2.6rem]">
                {heading}
              </h2>
              <div
                className="animate-draw-line mt-3.5 h-[3px] w-16 bg-gradient-to-r from-accent via-brand to-transparent"
                aria-hidden
              />
              <ReadMoreText
                text={description}
                wordLimit={22}
                className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base"
              />
            </div>

            <div className="relative aspect-[16/10] w-full min-h-[13rem] overflow-hidden sm:aspect-[16/9] sm:min-h-0 lg:aspect-auto lg:h-[15.5rem] lg:max-h-[15.5rem]">
              <div className="absolute inset-0">
                <MarketAdvisoryVisual activeOffering={activeOffering} />
              </div>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 lg:mt-12">
            <div className="animate-fade-up delay-1 border-t border-line pt-6 sm:pt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Market offerings
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {services.map((item, index) => {
                const isActive = activeOffering === index;

                return (
                  <article
                    key={item.title}
                    onMouseEnter={() => handleCardEnter(index)}
                    onMouseLeave={handleCardLeave}
                    onFocus={() => handleCardEnter(index)}
                    onBlur={handleCardLeave}
                    tabIndex={0}
                    className={`animate-fade-up group relative overflow-hidden rounded-xl border bg-background/70 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_40px_rgba(26,63,115,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 sm:rounded-2xl sm:p-6 ${
                      delays[index % delays.length] || ""
                    } ${index === services.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""} ${
                      isActive
                        ? "border-brand/30 shadow-[0_18px_40px_rgba(26,63,115,0.08)]"
                        : "border-line"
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
                          ? "bg-accent/20"
                          : "bg-accent/0 group-hover:bg-accent/20"
                      }`}
                      aria-hidden
                    />

                    <h3 className="relative font-display text-lg tracking-tight text-brand-deep sm:text-xl">
                      {item.title}
                    </h3>
                    <div
                      className={`relative mt-2.5 h-px origin-left transition-all duration-500 ${
                        isActive
                          ? "w-14 bg-accent"
                          : "w-8 bg-brand/20 group-hover:w-14 group-hover:bg-accent"
                      }`}
                      aria-hidden
                    />
                    <p className="relative mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="animate-fade-up delay-2 mt-10 border-t border-line pt-8 sm:mt-12 sm:pt-9 lg:mt-14">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Closing note
              </p>
              <p className="mt-3.5 font-display text-lg leading-snug tracking-tight text-brand-deep sm:mt-4 sm:text-2xl lg:text-[1.65rem]">
                {closingNote.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
