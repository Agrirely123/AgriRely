import AdvisoryNetworkVisual from "@/components/advisory/AdvisoryNetworkVisual";
import { advisoryContent } from "@/data/advisoryContent";

const audienceSignals = ["Farmers", "Traders", "Buyers", "FPOs"];

export default function OverviewSection({ data }) {
  const { hero } = data ?? advisoryContent;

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
          <div className="animate-fade-up max-w-4xl">
            <h1 className="font-display text-[clamp(2rem,6.5vw,3.5rem)] leading-[0.92] tracking-tight text-brand-deep">
              {hero.heading}
            </h1>
            <div
              className="animate-draw-line mt-3 h-[3px] w-14 bg-gradient-to-r from-accent via-accent-soft to-brand/40 sm:mt-3.5 sm:w-16"
              aria-hidden
            />
          </div>

          <div className="mt-5 grid items-center gap-5 sm:mt-6 sm:gap-6 lg:mt-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div className="animate-fade-up delay-1 max-w-2xl">
              <p className="mt-0 text-sm leading-relaxed text-muted sm:text-base">
                {hero.description}
              </p>

              <ul className="mt-5 flex flex-wrap items-center gap-x-0 gap-y-2 border-t border-line pt-4 sm:mt-6 sm:pt-5">
                {audienceSignals.map((signal, index) => (
                  <li key={signal} className="flex items-center">
                    {index > 0 ? (
                      <span
                        className="mx-3 h-1 w-1 rounded-full bg-accent sm:mx-4"
                        aria-hidden
                      />
                    ) : null}
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-deep sm:text-xs">
                      {signal}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-fade-up delay-2 relative aspect-[16/10] w-full min-h-[13.5rem] overflow-hidden sm:aspect-[16/9] sm:min-h-0 lg:aspect-auto lg:h-[16.5rem] lg:max-h-[16.5rem]">
              <div className="absolute inset-0">
                <AdvisoryNetworkVisual />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
