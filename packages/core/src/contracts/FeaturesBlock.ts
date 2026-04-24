export interface Feature {
  icon?: string;
  title: string;
  description: string;
}

export interface FeaturesBlockProps {
  title?: string;
  subtitle?: string;
  items: Feature[];
  variant: "grid" | "list" | "alternating";
  columns?: 2 | 3 | 4;
}
