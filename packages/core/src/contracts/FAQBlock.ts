export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQBlockProps {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
  variant: "accordion" | "list";
}
