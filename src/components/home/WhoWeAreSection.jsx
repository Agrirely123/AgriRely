import Image from "next/image";
import ReadMoreText from "@/components/ui/ReadMoreText";
import { homeContent } from "@/data/homeContent";

export default function WhoWeAreSection({ data }) {
  const content = data ?? homeContent;
  const { heading, description, description2, description3, image } =
    content.whoWeAre;
  const imageSrc = image || "/images/home/who-we-are.jpg";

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

          <div className="animate-fade-up delay-1 relative aspect-[16/9] w-full overflow-hidden sm:aspect-[16/10]">
            <Image
              src={imageSrc}
              alt="Fresh horticulture produce linking farms to global markets"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(160deg,rgba(26,63,115,0.08)_0%,transparent_40%,rgba(26,63,115,0.35)_100%)]"
              aria-hidden
            />
            <div
              className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-accent via-brand to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}
