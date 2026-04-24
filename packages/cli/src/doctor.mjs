#!/usr/bin/env node
/**
 * unholy-doctor — Phase 1b MVP
 * Validates site.config.json and scans for missing @override-contract annotations.
 * Phase 3 will replace regex scanning with a full TS AST pass.
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";

// ── ANSI helpers ─────────────────────────────────────────────────────────────
const c = {
  reset: "\x1b[0m",
  bold:  "\x1b[1m",
  red:   "\x1b[31m",
  yellow:"\x1b[33m",
  green: "\x1b[32m",
  cyan:  "\x1b[36m",
  gray:  "\x1b[90m",
};
const warn  = (msg) => console.warn(`  ${c.yellow}⚠${c.reset}  ${msg}`);
const error = (msg) => console.error(`  ${c.red}✖${c.reset}  ${msg}`);
const ok    = (msg) => console.log(`  ${c.green}✔${c.reset}  ${c.gray}${msg}${c.reset}`);
const info  = (msg) => console.log(`  ${c.cyan}ℹ${c.reset}  ${msg}`);

// ── Block compatibility matrix ────────────────────────────────────────────────
const COMPAT_MATRIX = {
  hero:        ["company", "institution", "homeshopping", "community"],
  features:    ["company", "institution", "community"],
  cta:         ["company", "institution", "homeshopping", "community"],
  contact:     ["company", "institution"],
  faq:         ["company", "institution", "homeshopping"],
  productGrid: ["homeshopping"],
  cartDrawer:  ["homeshopping"],
  postFeed:    ["institution", "community"],
};

// ── Required content fields per section ID ───────────────────────────────────
const REQUIRED_CONTENT = {
  hero:     ["title"],
  features: ["items"],
  cta:      ["title", "ctaText", "ctaHref"],
  contact:  ["title"],
  faq:      ["items"],
};

const KNOWN_BLOCK_IDS = new Set(Object.keys(REQUIRED_CONTENT));

// ── Entry ─────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const cwdIdx = args.indexOf("--cwd");
const cwd = cwdIdx !== -1 ? resolve(args[cwdIdx + 1]) : process.cwd();

console.log();
console.log(`${c.bold}unholy-doctor${c.reset} ${c.gray}v0.1.0-mvp${c.reset}`);
console.log(`${c.gray}Checking: ${cwd}${c.reset}`);
console.log();

let issues = 0;

// ── 1. Locate site.config.json ────────────────────────────────────────────────
const configPath = join(cwd, "site.config.json");
if (!existsSync(configPath)) {
  error(`site.config.json not found at ${configPath}`);
  error("Run this command from your template directory (e.g. templates/company).");
  console.log();
  process.exit(1);
}

let siteConfig;
try {
  siteConfig = JSON.parse(readFileSync(configPath, "utf8"));
} catch (e) {
  error(`Failed to parse site.config.json: ${e.message}`);
  process.exit(1);
}

ok("site.config.json found and valid JSON");

// ── 2. Validate sections[] ────────────────────────────────────────────────────
console.log();
console.log(`${c.bold}Sections${c.reset}`);

const sections     = siteConfig.sections ?? [];
const content      = siteConfig.content  ?? {};
const templateType = siteConfig.type ?? "company";

if (sections.length === 0) {
  warn('No sections defined. Add a "sections" array to site.config.json.');
  issues++;
}

for (const section of sections) {
  if (section.enabled === false) {
    ok(`[${section.id}] skipped (disabled)`);
    continue;
  }

  if (!KNOWN_BLOCK_IDS.has(section.id)) {
    warn(`[${section.id}] unknown block ID — no matching block component exists`);
    info(`  Known IDs: ${[...KNOWN_BLOCK_IDS].join(", ")}`);
    issues++;
    continue;
  }

  const compatibleTypes = COMPAT_MATRIX[section.id];
  if (compatibleTypes && !compatibleTypes.includes(templateType)) {
    error(`[${section.id}] incompatible with template type "${templateType}"`);
    info(`  Compatible with: ${compatibleTypes.join(", ")}`);
    issues++;
  }

  const required = REQUIRED_CONTENT[section.id];
  const sectionContent = content[section.id] ?? {};
  const missing = required.filter((field) => {
    const val = sectionContent[field];
    if (val === undefined || val === null || val === "") return true;
    if (Array.isArray(val) && val.length === 0) return true;
    return false;
  });

  if (missing.length > 0) {
    warn(`[${section.id}] missing required content: ${missing.map((f) => `"${f}"`).join(", ")}`);
    info(`  Add these fields under content.${section.id} in site.config.json`);
    issues++;
  } else {
    ok(`[${section.id}] content OK`);
  }
}

// ── 3. @override-contract annotation check ───────────────────────────────────
console.log();
console.log(`${c.bold}Override contracts${c.reset}`);

const userBlocksDir = join(cwd, "src", "blocks");
if (!existsSync(userBlocksDir)) {
  ok("No src/blocks/ directory — no overrides to check");
} else {
  let overrideFiles;
  try {
    overrideFiles = readdirSync(userBlocksDir).filter((f) => f.endsWith(".astro"));
  } catch {
    overrideFiles = [];
  }

  if (overrideFiles.length === 0) {
    ok("No custom block overrides found");
  } else {
    for (const file of overrideFiles) {
      const filePath = join(userBlocksDir, file);
      const source = readFileSync(filePath, "utf8");

      // Skip if it's a framework block (has @block-id)
      if (/@block-id:/i.test(source)) {
        ok(`${file} is a framework block — skipped`);
        continue;
      }

      // User override: must have @override-contract
      if (!/@override-contract:/i.test(source)) {
        warn(`${file} is missing @override-contract annotation`);
        info(`  Add "// @override-contract: <ContractType>" in the frontmatter`);
        info(`  Example: // @override-contract: HeroBlockProps`);
        issues++;
      } else {
        ok(`${file} has @override-contract annotation`);
      }
    }
  }
}

// ── Summary ───────────────────────────────────────────────────────────────────
console.log();
if (issues === 0) {
  console.log(`${c.green}${c.bold}✔ No issues found.${c.reset}`);
} else {
  console.log(`${c.yellow}${c.bold}Found ${issues} issue${issues === 1 ? "" : "s"}.${c.reset}`);
}
console.log();
process.exit(issues > 0 ? 1 : 0);
