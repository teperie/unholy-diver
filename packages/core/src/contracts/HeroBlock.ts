export interface HeroBlockProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  image?: { src: string; alt: string };
  variant: "centered" | "split" | "banner" | "video";
}
