#!/usr/bin/env node
/**
 * Bundle size check — verifies initial JS chunks stay under budget.
 * Budget: < 60 KB gzip (matches PRD acceptance criteria).
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const c = {
  reset:  "\x1b[0m",
  bold:   "\x1b[1m",
  red:    "\x1b[31m",
  green:  "\x1b[32m",
  yellow: "\x1b[33m",
  gray:   "\x1b[90m",
};

const BUDGET_KB = 60;
const args = process.argv.slice(2);
const distDir = resolve(args[0] ?? "templates/company/dist");
const astroDir = join(distDir, "_astro");

console.log();
console.log(`${c.bold}Bundle Size Check${c.reset} ${c.gray}(budget: ${BUDGET_KB}KB gzip)${c.reset}`);
console.log(`${c.gray}Directory: ${distDir}${c.reset}`);
console.log();

let jsFiles;
try {
  jsFiles = readdirSync(astroDir).filter((f) => f.endsWith(".js"));
} catch {
  console.error(`  ${c.red}✖${c.reset}  dist/_astro not found — run pnpm build:company first`);
  process.exit(1);
}

let over = 0;

for (const file of jsFiles) {
  const content = readFileSync(join(astroDir, file));
  const gzipBytes = gzipSync(content).length;
  const gzipKb = (gzipBytes / 1024).toFixed(1);
  const pct = Math.round((gzipBytes / 1024 / BUDGET_KB) * 100);
  const bar = "█".repeat(Math.min(Math.round(pct / 5), 20));

  if (gzipBytes / 1024 > BUDGET_KB) {
    console.log(`  ${c.red}✖${c.reset}  ${file.padEnd(40)} ${c.red}${gzipKb} KB${c.reset} ${c.gray}(${pct}% of budget)${c.reset}`);
    over++;
  } else {
    const color = pct > 80 ? c.yellow : c.green;
    console.log(`  ${c.green}✔${c.reset}  ${file.padEnd(40)} ${color}${gzipKb} KB${c.reset} ${c.gray}${bar} ${pct}%${c.reset}`);
  }
}

console.log();
if (over === 0) {
  console.log(`${c.green}${c.bold}✔ All chunks within ${BUDGET_KB}KB gzip budget.${c.reset}`);
} else {
  console.log(`${c.red}${c.bold}✖ ${over} chunk${over > 1 ? "s" : ""} exceed the ${BUDGET_KB}KB gzip budget.${c.reset}`);
}
console.log();
process.exit(over > 0 ? 1 : 0);
