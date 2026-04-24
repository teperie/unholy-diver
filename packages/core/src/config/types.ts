export interface SiteInfo {
  name: string;
  tagline?: string;
  description?: string;
  url?: string;
  language?: string;
  logo?: string;
  favicon?: string;
}

export interface ThemeConfig {
  preset?: "default" | "dark" | "warm" | "minimal";
  primaryColor?: string;
  secondaryColor?: string;
  fontFamily?: string;
  borderRadius?: "none" | "sm" | "md" | "lg";
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface HeaderConfig {
  type?: "fixed" | "sticky" | "static";
  showCta?: boolean;
  ctaText?: string;
  ctaHref?: string;
  nav?: NavItem[];
}

export interface FooterConfig {
  type?: "minimal" | "simple" | "detailed";
  companyInfo?: string;
  copyright?: string;
  socialLinks?: {
    instagram?: string;
    kakao?: string;
    youtube?: string;
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface SectionConfig {
  id: string;
  enabled: boolean;
  variant?: string;
  props?: Record<string, unknown>;
}

export interface KrConfig {
  businessNumber?: string;
  onlineBusinessNumber?: string;
  naverSiteVerification?: string;
  kakaoSDK?: string;
  privacyPolicyUrl?: string;
  termsUrl?: string;
}

export interface SiteConfig {
  $schema?: string;
  frameworkVersion?: string;
  type: "company" | "institution" | "homeshopping" | "community";
  site: SiteInfo;
  theme?: ThemeConfig;
  header?: HeaderConfig;
  footer?: FooterConfig;
  sections?: SectionConfig[];
  content?: Record<string, unknown>;
  kr?: KrConfig;
}

export function defineConfig(config: SiteConfig): SiteConfig {
  return config;
}
