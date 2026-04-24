export type TemplateType = "company" | "institution" | "homeshopping" | "community";
export type BlockId = "hero" | "features" | "cta" | "contact" | "faq" | "productGrid" | "cartDrawer" | "postFeed";

const COMPAT_MATRIX: Record<BlockId, TemplateType[]> = {
  hero:        ["company", "institution", "homeshopping", "community"],
  features:    ["company", "institution", "community"],
  cta:         ["company", "institution", "homeshopping", "community"],
  contact:     ["company", "institution"],
  faq:         ["company", "institution", "homeshopping"],
  productGrid: ["homeshopping"],
  cartDrawer:  ["homeshopping"],
  postFeed:    ["institution", "community"],
};

export interface SectionEntry {
  id: string;
  enabled?: boolean;
  [key: string]: unknown;
}

export interface CompatError {
  blockId: string;
  templateType: TemplateType;
}

export function checkSectionCompat(
  templateType: TemplateType,
  sections: SectionEntry[]
): CompatError[] {
  const errors: CompatError[] = [];
  for (const section of sections) {
    if (section.enabled === false) continue;
    const allowed = COMPAT_MATRIX[section.id as BlockId];
    if (allowed && !allowed.includes(templateType)) {
      errors.push({ blockId: section.id, templateType });
    }
  }
  return errors;
}

export function assertSectionCompat(
  templateType: TemplateType,
  sections: SectionEntry[]
): void {
  const errors = checkSectionCompat(templateType, sections);
  if (errors.length > 0) {
    const lines = errors.map(
      (e) => `  • Block "${e.blockId}" is not compatible with template type "${e.templateType}"`
    );
    throw new Error(
      `[unholy-diver] Block compatibility error:\n${lines.join("\n")}\n` +
      `See the compatibility matrix in the docs.`
    );
  }
}
