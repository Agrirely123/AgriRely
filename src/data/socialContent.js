export const SOCIAL_PLATFORMS = [
  {
    id: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/AgriRely",
  },
  {
    id: "x",
    label: "X",
    url: "https://x.com/AgriRely",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://in.linkedin.com/company/AgriRely",
  },
  {
    id: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/AgriRely",
  },
];

/** Seed + fallback for PageContent `social` */
export const socialContent = {
  links: SOCIAL_PLATFORMS.map((platform) => ({
    id: platform.id,
    label: platform.label,
    url: platform.url,
  })),
};

export function normalizeSocialLinks(links) {
  const incoming = Array.isArray(links) ? links : [];
  const byId = new Map(
    incoming
      .filter((item) => item && typeof item === "object" && item.id)
      .map((item) => [String(item.id), item])
  );

  return SOCIAL_PLATFORMS.map((platform) => {
    const saved = byId.get(platform.id);
    const savedUrl = sanitizeSocialUrl(saved?.url, platform.id);
    return {
      id: platform.id,
      label: saved?.label || platform.label,
      url: savedUrl || platform.url,
    };
  });
}

export function sanitizeSocialUrl(value, id) {
  const raw = String(value ?? "").trim();
  if (!raw) return "";

  if (id === "whatsapp" && /^\+?\d[\d\s()-]+$/.test(raw)) {
    return `https://wa.me/${raw.replace(/\D/g, "")}`;
  }

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
    return withProtocol;
  } catch {
    return "";
  }
}

export function getVisibleSocialLinks(links) {
  return normalizeSocialLinks(links).filter((link) => Boolean(link.url));
}
