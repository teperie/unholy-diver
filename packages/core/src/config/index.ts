export { defineConfig } from "./types.js";
export type { SiteConfig, SiteInfo, ThemeConfig, HeaderConfig, FooterConfig, SectionConfig, KrConfig, NavItem } from "./types.js";
export { getDefaults, companyDefaults, institutionDefaults } from "./defaults.js";
export { checkSectionCompat, assertSectionCompat } from "./compat.js";
export type { TemplateType, BlockId, SectionEntry, CompatError } from "./compat.js";
