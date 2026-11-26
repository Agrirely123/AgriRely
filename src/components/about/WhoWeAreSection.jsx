import ReadMoreText from "@/components/ui/ReadMoreText";
import WhoWeAreEditorialImage from "@/components/about/WhoWeAreEditorialImage";
import { aboutContent } from "@/data/aboutContent";

export default function WhoWeAreSection({ data }) {
  const { hero, intro } = data ?? aboutContent;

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
        <div className="mx-auto grid w-full max-w-7xl items-start gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-12">
          <div className="animate-fade-up min-w-0 max-w-xl lg:max-w-none">
            <h1 className="font-display text-[clamp(2rem,6.5vw,3.5rem)] leading-[0.92] tracking-tight text-brand-deep">
              {hero.heading}
            </h1>
            <div
              className="animate-draw-line mt-3 h-[3px] w-14 bg-gradient-to-r from-accent via-accent-soft to-brand/40 sm:mt-3.5 sm:w-16"
              aria-hidden
            />
            <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-3.5 sm:text-base">
              {hero.description.split("Women-Owned").map((part, index, parts) => (
                <span key={index}>
                  {part}
                  {index < parts.length - 1 && (
                    <span className="font-semibold text-foreground">Women-Owned</span>
                  )}
                </span>
              ))}
            </p>

            <div className="mt-4 sm:mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
                Who We Are
              </p>
              <ReadMoreText
                text={intro.description}
                wordLimit={24}
                className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3 sm:text-base"
              />
              <ReadMoreText
                text={intro.description2}
                wordLimit={22}
                className="mt-2.5 text-sm leading-relaxed text-foreground/80 sm:text-base"
              />
            </div>
          </div>

          <div className="relative w-full min-w-0 lg:sticky lg:top-24">
            <WhoWeAreEditorialImage />
          </div>
        </div>
      </div>
    </section>
  );
}
