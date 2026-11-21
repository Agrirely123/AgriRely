import Image from "next/image";

const BRAND_ICONS = {
  instagram: "/images/social/instagram.png",
  x: "/images/social/x.png",
  twitter: "/images/social/x.png",
  linkedin: "/images/social/linkedin.png",
  facebook: "/images/social/facebook.png",
};

const sizeClasses = {
  sm: "h-9 w-9",
  md: "h-10 w-10",
};

const imageSizes = {
  sm: 36,
  md: 40,
};

export function SocialPlatformIcon({ id, size = 36 }) {
  const src = BRAND_ICONS[id];
  if (!src) return null;

  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      className="h-full w-full object-contain"
      aria-hidden
    />
  );
}

export default function SocialIcons({
  links = [],
  variant = "light",
  size = "md",
  className = "",
}) {
  const items = (links ?? []).filter((link) => link?.id && link?.url && BRAND_ICONS[link.id]);

  if (!items.length) return null;

  const px = imageSizes[size] ?? imageSizes.md;

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((link) => {
        const label = link.label || link.id;
        const classes = `inline-flex items-center justify-center transition duration-300 hover:scale-105 hover:opacity-90 ${sizeClasses[size]} ${
          variant === "light" ? "drop-shadow-sm" : ""
        }`;

        return (
          <li key={link.id}>
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={classes}
            >
              <SocialPlatformIcon id={link.id} size={px} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
