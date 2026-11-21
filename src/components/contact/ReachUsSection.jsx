import Image from "next/image";
import { contactContent } from "@/data/contactContent";

const locationItems = [
  { label: "Global", key: "global" },
  { label: "India", key: "india" },
  { label: "Corporate HQ", key: "corporateHQ" },
];

export default function ReachUsSection({ data }) {
  const { hero, reachUs } = data ?? contactContent;
  const heroImage = hero?.image || "/images/contact/hero.jpg";
  const reachImage = reachUs?.image || "/images/contact/reach-us.jpg";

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
          <div className="animate-fade-up max-w-3xl">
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
          </div>

          <div className="mt-5 grid items-center gap-5 sm:mt-6 sm:gap-6 lg:mt-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <p className="animate-fade-up delay-1 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {hero.description}
            </p>

            <div className="animate-fade-up delay-2 relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={heroImage}
                alt="Talking with AgriRely about products, services, and partnership"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(160deg,rgba(26,63,115,0.1)_0%,transparent_42%,rgba(26,63,115,0.38)_100%)]"
                aria-hidden
              />
              <div
                className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-accent via-brand to-transparent"
                aria-hidden
              />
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
                  {locationItems.map((item, index) => (
                    <li
                      key={item.key}
                      className={`animate-fade-up flex items-start gap-3 sm:gap-3.5 ${
                        index === 0
                          ? "delay-1"
                          : index === 1
                            ? "delay-2"
                            : "delay-3"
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
                  ))}
                </ul>
              </div>

              <div className="relative aspect-[16/9] w-full overflow-hidden lg:mt-1">
                <Image
                  src={reachImage}
                  alt="AgriRely offices and global presence"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(160deg,rgba(26,63,115,0.1)_0%,transparent_42%,rgba(26,63,115,0.38)_100%)]"
                  aria-hidden
                />
                <div
                  className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-accent via-brand to-transparent"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
