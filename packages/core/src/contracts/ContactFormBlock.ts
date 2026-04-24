export interface ContactFormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select";
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export interface ContactFormBlockProps {
  title?: string;
  subtitle?: string;
  fields?: ContactFormField[];
  submitText?: string;
  successMessage?: string;
  formspreeId?: string;
  netlifyForm?: boolean;
  address?: string;
  phone?: string;
  email?: string;
  mapProvider?: "naver" | "kakao" | "openstreetmap" | "none";
  mapQuery?: string;
  variant: "form" | "map" | "split";
}
