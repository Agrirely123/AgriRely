import Image from "next/image";
import Link from "next/link";
import ReadMoreText from "@/components/ui/ReadMoreText";
import { homeContent } from "@/data/homeContent";

const delays = ["delay-1", "delay-2", "delay-3"];

export default function PhilosophySection({ data }) {
  const content = data ?? homeContent;
  const { heading, description, description2, image, pillars } =
    content.philosophy;
  const promise = content.ourPromise;
  const imageSrc = image || "/images/home/philosophy.jpg";
  const pillarItems =
    pillars?.length > 0
      ? pillars
      : [
          {
            title: "Quality",
            description:
              "Quality standards guide sourcing, processing, storage, and distribution — ensuring consistency, safety, and reliability.",
          },
          {
            title: "Trust",
            description:
              "Transparent pricing, ethical trading, and timely execution build lasting partnerships with farmers, buyers, and partners.",
          },
          {
            title: "Impact",
            description:
              "We empower farmers and integrate them into modern supply chains for inclusive, sustainable growth.",
          },
        ];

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

      <div className="relative px-5 py-8 sm:px-8 sm:py-11 lg:px-10 lg:py-12">
        <div className="mx-auto grid w-full max-w-7xl gap-6 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14">
          <div className="animate-fade-up min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-soft sm:text-xs">
              {heading}
            </p>

            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-3 sm:gap-3.5">
              {pillarItems.map((pillar, index) => (
                <Link
                  key={pillar.title}
                  href="/about-us#quality-trust-impact"
                  aria-label={`${pillar.title} — read more on About Us`}
                  className={`group relative block overflow-hidden rounded-xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm transition-all duration-500 hover:-translate-y-0.5 hover:border-accent-soft/50 hover:bg-white/[0.11] hover:shadow-[0_14px_32px_rgba(0,0,0,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft/70 sm:rounded-2xl sm:p-5 ${
                    delays[index] || ""
                  }`}
                >
                  <div
                    className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-accent-soft via-accent to-transparent opacity-80"
                    aria-hidden
                  />
                  <div className="relative flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl leading-none tracking-tight transition duration-500 group-hover:text-accent-soft sm:text-[1.35rem]">
                      {pillar.title}
                    </h3>
                    <span
                      className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-white/40 transition-all duration-500 group-hover:translate-x-1 group-hover:border-accent-soft/60 group-hover:bg-accent-soft/15 group-hover:text-accent-soft group-hover:shadow-[0_0_0_4px_rgba(224,230,102,0.12)]"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                  <p className="relative mt-2.5 line-clamp-2 text-[12px] leading-relaxed text-white/70 transition duration-500 group-hover:text-white/90 sm:text-[13px]">
                    {pillar.description}
                  </p>
                </Link>
              ))}
            </div>

            <div
              className="animate-draw-line mt-4 h-[3px] w-14 bg-gradient-to-r from-accent-soft via-accent to-transparent sm:mt-5 sm:w-16"
              aria-hidden
            />
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-4 sm:text-base">
              {description}
            </p>
            <ReadMoreText
              text={description2}
              wordLimit={18}
              tone="light"
              className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/65 sm:mt-3 sm:text-base"
            />
          </div>

          <div className="animate-fade-up delay-1 relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={imageSrc}
              alt="Freshly harvested produce capturing Quality, Trust, Impact"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(160deg,rgba(20,35,58,0.12)_0%,transparent_42%,rgba(20,35,58,0.42)_100%)]"
              aria-hidden
            />
            <div
              className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-accent-soft via-accent to-transparent"
              aria-hidden
            />
          </div>
        </div>

        <div className="mx-auto mt-6 w-full max-w-7xl sm:mt-8">
          <div className="animate-fade-up delay-1 relative min-w-0 overflow-hidden bg-white/8 px-4 py-5 sm:hidden">
            <div
              className="absolute bottom-0 left-0 top-0 w-[3px] bg-gradient-to-b from-accent-soft via-accent to-transparent"
              aria-hidden
            />
            <p className="pl-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
              {promise.heading}
            </p>
            <ReadMoreText
              text={promise.description}
              wordLimit={16}
              tone="light"
              className="mt-2.5 pl-2 font-display text-base leading-snug tracking-tight"
            />
            <ReadMoreText
              text={promise.description2}
              wordLimit={14}
              tone="light"
              className="mt-2.5 pl-2 text-sm leading-relaxed text-white/65"
            />
          </div>

          <div className="animate-fade-up delay-1 relative hidden min-w-0 border-t border-white/15 pt-6 sm:block">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-soft">
              {promise.heading}
            </p>
            <p className="mt-3 font-display text-xl leading-snug tracking-tight sm:text-2xl">
              {promise.description}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              {promise.description2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
