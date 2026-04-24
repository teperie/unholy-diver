export interface CTABlockProps {
  title: string;
  subtitle?: string;
  ctaText: string;
  ctaHref: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  variant: "centered" | "split";
  background?: "primary" | "secondary" | "muted";
}
