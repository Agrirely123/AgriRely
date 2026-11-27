import ReadMoreText from "@/components/ui/ReadMoreText";
import WhoWeAreLinkageVisual from "@/components/about/WhoWeAreLinkageVisual";
import { homeContent } from "@/data/homeContent";

export default function WhoWeAreSection({ data }) {
  const content = data ?? homeContent;
  const { heading, description, description2, description3 } = content.whoWeAre;

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grain" aria-hidden />
      <div
        className="pointer-events-none absolute -right-16 top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-brand/10 blur-3xl"
        aria-hidden
      />

      <div className="relative px-5 py-9 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="container-page grid items-center gap-5 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="animate-fade-up max-w-xl">
            <h2 className="font-display text-[1.75rem] leading-[0.95] tracking-tight text-brand-deep sm:text-4xl lg:text-[2.75rem]">
              {heading}
            </h2>
            <div
              className="animate-draw-line mt-3.5 h-[3px] w-14 bg-gradient-to-r from-accent via-accent-soft to-brand/40 sm:mt-4 sm:w-16"
              aria-hidden
            />
            <ReadMoreText
              text={description}
              wordLimit={22}
              className="mt-4 text-sm leading-relaxed text-foreground/80 sm:mt-5 sm:text-base"
            />
            <ReadMoreText
              text={description2}
              wordLimit={20}
              className="mt-3 text-sm leading-relaxed text-foreground/80 sm:text-base"
            />
            <ReadMoreText
              text={description3}
              wordLimit={20}
              className="mt-3 text-sm leading-relaxed text-foreground/80 sm:text-base"
            />
          </div>

          <div className="animate-fade-up delay-1 relative w-full min-w-0">
            <WhoWeAreLinkageVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
