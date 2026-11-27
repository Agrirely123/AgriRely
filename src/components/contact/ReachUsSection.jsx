"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import ContactGlobalConnectVisual from "@/components/contact/ContactGlobalConnectVisual";
import ReachUsMapVisual from "@/components/contact/ReachUsMapVisual";
import { contactContent } from "@/data/contactContent";

const locationItems = [
  { label: "Global", key: "global" },
  { label: "India", key: "india" },
  { label: "Corporate HQ", key: "corporateHQ" },
];

const REGION_CYCLE = ["corporateHQ", "india", "global"];
const REGION_CYCLE_MS = 3500;

const INQUIRY_PILLS = [
  {
    id: "quote",
    label: "Global Trade & Bulk Sourcing",
    icon: "trade",
  },
  {
    id: "supplier",
    label: "Farmer & FPO Partnerships",
    icon: "farm",
  },
  {
    id: "msg",
    label: "Advisory & Platform Support",
    icon: "advisory",
  },
];

function PillIcon({ type }) {
  if (type === "trade") {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0 text-brand" aria-hidden>
        <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M10 3.5v13M3.5 10h13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M5.2 6.2c1.4 1 3 1.5 4.8 1.5s3.4-.5 4.8-1.5M5.2 13.8c1.4-1 3-1.5 4.8-1.5s3.4.5 4.8 1.5"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === "farm") {
    return (
      <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0 text-accent" aria-hidden>
        <path
          d="M10 2.5c.4 2.2 1.6 3.6 3.5 4.5-1.9.9-3.1 2.3-3.5 4.5-.4-2.2-1.6-3.6-3.5-4.5C8.4 6.1 9.6 4.7 10 2.5Z"
          fill="currentColor"
        />
        <path d="M10 11.5v6M7.5 15.5h5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 shrink-0 text-brand" aria-hidden>
      <circle cx="4" cy="10" r="1.8" fill="currentColor" />
      <circle cx="16" cy="5" r="1.8" fill="currentColor" />
      <circle cx="16" cy="15" r="1.8" fill="currentColor" />
      <path
        d="M5.8 10H12M5.8 10L14.2 5.5M5.8 10l8.4 4.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function scrollToContactForms(tabId) {
  if (typeof window === "undefined") return;
  if (tabId) {
    window.dispatchEvent(new CustomEvent("contact-tab", { detail: tabId }));
  }
  const target = document.getElementById("contact-forms");
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function ReachUsSection({ data }) {
  const { hero, reachUs } = data ?? contactContent;
  const [activeRegion, setActiveRegion] = useState("corporateHQ");
  const hoveringRegionRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (hoveringRegionRef.current) return;
      setActiveRegion((prev) => {
        const idx = REGION_CYCLE.indexOf(prev);
        return REGION_CYCLE[(idx + 1) % REGION_CYCLE.length];
      });
    }, REGION_CYCLE_MS);
    return () => window.clearInterval(id);
  }, []);

  const handleRegionEnter = (key) => {
    hoveringRegionRef.current = true;
    setActiveRegion(key);
  };

  const handleRegionLeave = () => {
    hoveringRegionRef.current = false;
  };

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 grain" aria-hidden />
      <div
        className="pointer-events-none absolute -right-16 top-16 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-10 h-64 w-64 rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />

      <div className="relative px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="grid items-center gap-6 sm:gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <motion.div
              className="max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-display text-[clamp(2rem,6.5vw,3.5rem)] leading-[0.92] tracking-tight text-brand-deep">
                {hero.heading}
              </h1>
              <p className="mt-3 font-display text-xl leading-snug tracking-tight text-brand sm:mt-3.5 sm:text-2xl lg:text-[1.75rem]">
                {hero.subheading}
              </p>
              <div
                className="animate-draw-line mt-3 h-[3px] w-14 bg-brand sm:mt-3.5 sm:w-16"
                aria-hidden
              />

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-base">
                {hero.description}
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:gap-3">
                {INQUIRY_PILLS.map((pill, index) => (
                  <motion.button
                    key={pill.id}
                    type="button"
                    onClick={() => scrollToContactForms(pill.id)}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.08 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-3 text-left shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-background/80 transition duration-300 group-hover:border-accent/40">
                      <PillIcon type={pill.icon} />
                    </span>
                    <span className="min-w-0 flex-1 text-[13px] font-semibold tracking-tight text-brand-deep sm:text-sm">
                      {pill.label}
                    </span>
                    <span
                      className="text-sm text-brand/30 transition duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden
                    >
                      →
                    </span>
                  </motion.button>
                ))}
              </div>

              <motion.button
                type="button"
                onClick={() => scrollToContactForms("msg")}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group mt-5 inline-flex items-center gap-2.5 rounded-xl bg-[#0B2545] px-5 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_14px_30px_rgba(11,37,69,0.28)] transition duration-300 hover:bg-[#0d2f52] hover:shadow-[0_16px_34px_rgba(16,185,129,0.22)] hover:ring-2 hover:ring-emerald-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:mt-6"
              >
                Get in Touch
                <motion.span
                  aria-hidden
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex text-accent-soft transition duration-300 group-hover:text-accent"
                >
                  →
                </motion.span>
              </motion.button>
            </motion.div>

            <div className="relative aspect-[16/10] w-full min-h-[14rem] overflow-hidden sm:aspect-[16/9] sm:min-h-0 lg:aspect-auto lg:h-[22rem] lg:max-h-[22rem]">
              <div className="absolute inset-0">
                <ContactGlobalConnectVisual />
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-7 sm:mt-10 sm:pt-8 lg:mt-12 lg:pt-9">
            <div className="animate-fade-up delay-1 grid items-start gap-5 sm:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  Locations
                </p>
                <h2 className="mt-2.5 font-display text-[1.75rem] leading-[0.95] tracking-tight text-brand-deep sm:text-4xl lg:text-[2.6rem]">
                  {reachUs.heading}
                </h2>
                <div
                  className="animate-draw-line mt-3.5 h-[3px] w-16 bg-brand"
                  aria-hidden
                />

                <ul className="mt-6 space-y-4 sm:mt-7 sm:space-y-5">
                  {locationItems.map((item, index) => {
                    const isActive = activeRegion === item.key;

                    return (
                      <li
                        key={item.key}
                        onMouseEnter={() => handleRegionEnter(item.key)}
                        onMouseLeave={handleRegionLeave}
                        onFocus={() => handleRegionEnter(item.key)}
                        onBlur={handleRegionLeave}
                        tabIndex={0}
                        className={`animate-fade-up flex cursor-pointer items-start gap-3 rounded-xl border px-2.5 py-2 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 sm:gap-3.5 sm:px-3 sm:py-2.5 ${
                          index === 0
                            ? "delay-1"
                            : index === 1
                              ? "delay-2"
                              : "delay-3"
                        } ${
                          isActive
                            ? "border-accent/35 bg-accent/5 shadow-[0_10px_28px_rgba(26,63,115,0.06)]"
                            : "border-transparent hover:border-line hover:bg-background/60"
                        }`}
                      >
                        <Image
                          src="/images/contact/location.png"
                          alt=""
                          width={36}
                          height={36}
                          className="mt-0.5 h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
                          aria-hidden
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                            {item.label}
                          </p>
                          <p className="mt-1 font-display text-lg leading-snug tracking-tight text-brand-deep sm:text-xl">
                            {reachUs[item.key]}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="relative aspect-[16/10] w-full min-h-[13rem] overflow-hidden sm:aspect-[16/9] sm:min-h-0 lg:mt-1 lg:aspect-auto lg:h-[16.5rem] lg:max-h-[16.5rem]">
                <div className="absolute inset-0">
                  <ReachUsMapVisual activeRegion={activeRegion} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
