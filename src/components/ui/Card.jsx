import Link from "next/link";

export default function Card({ title, description, href }) {
  const content = (
    <>
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="font-display text-2xl text-brand-deep">{title}</h3>
        {href ? (
          <span className="mt-1 shrink-0 text-sm font-semibold text-brand transition group-hover:translate-x-1">
            Explore →
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        {description}
      </p>
    </>
  );

  const className =
    "group block border-t border-line pt-8 transition duration-300 hover:border-brand";

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
