import type { SiteConfig } from "./types.js";

export const companyDefaults: Partial<SiteConfig> = {
  theme: {
    preset: "default",
    primaryColor: "#2563eb",
    fontFamily: "Pretendard",
    borderRadius: "md",
  },
  header: {
    type: "sticky",
    showCta: true,
    ctaText: "문의하기",
    ctaHref: "#contact",
    nav: [
      { label: "소개", href: "#about" },
      { label: "서비스", href: "#services" },
      { label: "연락처", href: "#contact" },
    ],
  },
  footer: {
    type: "detailed",
  },
  sections: [
    { id: "hero", enabled: true, variant: "centered" },
    { id: "features", enabled: true, variant: "grid" },
    { id: "cta", enabled: true },
    { id: "contact", enabled: true, variant: "form" },
    { id: "faq", enabled: false },
  ],
};

export const institutionDefaults: Partial<SiteConfig> = {
  theme: {
    preset: "default",
    primaryColor: "#1d4ed8",
    fontFamily: "Pretendard",
    borderRadius: "sm",
  },
  header: {
    type: "static",
    showCta: false,
    nav: [
      { label: "기관소개", href: "#about" },
      { label: "주요사업", href: "#programs" },
      { label: "공지사항", href: "#news" },
      { label: "오시는길", href: "#contact" },
    ],
  },
  footer: {
    type: "detailed",
  },
  sections: [
    { id: "hero", enabled: true, variant: "banner" },
    { id: "features", enabled: true, variant: "list" },
    { id: "cta", enabled: false },
    { id: "contact", enabled: true, variant: "map" },
    { id: "faq", enabled: true },
  ],
};

export function getDefaults(type: SiteConfig["type"]): Partial<SiteConfig> {
  switch (type) {
    case "company":
      return companyDefaults;
    case "institution":
      return institutionDefaults;
    default:
      return companyDefaults;
  }
}
