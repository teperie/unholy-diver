#!/usr/bin/env node
/**
 * unholy-doctor v1 — TypeScript AST override-contract validation.
 * Scans src/blocks/*.astro for @override-contract annotations and validates
 * that the Props type satisfies the declared contract interface.
 *
 * Exit codes: 0 = all OK, 1 = contract mismatch, 2 = annotation missing
 */

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

// ── ANSI helpers ─────────────────────────────────────────────────────────────
const c = {
  reset:  "\x1b[0m",
  bold:   "\x1b[1m",
  red:    "\x1b[31m",
  yellow: "\x1b[33m",
  green:  "\x1b[32m",
  cyan:   "\x1b[36m",
  gray:   "\x1b[90m",
};
const fail  = (msg) => console.error(`  ${c.red}✖${c.reset}  ${msg}`);
const warn  = (msg) => console.warn(`  ${c.yellow}⚠${c.reset}  ${msg}`);
const ok    = (msg) => console.log(`  ${c.green}✔${c.reset}  ${c.gray}${msg}${c.reset}`);
const info  = (msg) => console.log(`      ${c.cyan}→${c.reset}  ${msg}`);

// ── Locate contracts directory ────────────────────────────────────────────────
function findContractsDir() {
  let dir = __dirname;
  for (let i = 0; i < 5; i++) {
    const candidate = join(dir, "packages", "core", "src", "contracts");
    if (existsSync(candidate)) return candidate;
    dir = dirname(dir);
  }
  return null;
}

// ── Astro frontmatter extraction ──────────────────────────────────────────────
function extractFrontmatter(source) {
  const m = source.match(/^---[\r\n]([\s\S]*?)[\r\n]---/);
  return m ? m[1] : "";
}

// ── Extract @override-contract annotation from frontmatter comments ───────────
function parseContractAnnotation(frontmatter) {
  const m = frontmatter.match(/@override-contract:\s*(\w+)/);
  return m ? m[1] : null;
}

// ── Get property name from a TypeScript AST member node ──────────────────────
function getMemberName(node, sf) {
  const name = node.name;
  if (!name) return null;
  if (ts.isIdentifier(name)) return name.text;
  if (ts.isStringLiteral(name)) return name.text;
  return name.getText(sf);
}

// ── Parse Props declaration from Astro frontmatter ───────────────────────────
// Returns { kind, ref, members } where:
//   kind = "alias" | "interface" | "literal" | "intersection" | "unknown"
//   ref  = string if kind is "alias" (the referenced type name)
//   members = [{ name, optional }]
function extractPropsDeclaration(frontmatter, filename) {
  const sf = ts.createSourceFile(filename, frontmatter, ts.ScriptTarget.Latest, true);

  for (const node of sf.statements) {
    if (ts.isInterfaceDeclaration(node) && node.name.text === "Props") {
      return {
        kind: "interface",
        ref: null,
        members: node.members
          .filter((m) => ts.isPropertySignature(m) && m.name)
          .map((m) => ({ name: getMemberName(m, sf), optional: !!m.questionToken }))
          .filter((m) => m.name !== null),
      };
    }

    if (ts.isTypeAliasDeclaration(node) && node.name.text === "Props") {
      const type = node.type;

      if (ts.isTypeReferenceNode(type)) {
        return { kind: "alias", ref: type.typeName.getText(sf), members: [] };
      }

      if (ts.isTypeLiteralNode(type)) {
        return {
          kind: "literal",
          ref: null,
          members: type.members
            .filter((m) => ts.isPropertySignature(m) && m.name)
            .map((m) => ({ name: getMemberName(m, sf), optional: !!m.questionToken }))
            .filter((m) => m.name !== null),
        };
      }

      // Intersection type: type Props = ContractName & { ... }
      if (ts.isIntersectionTypeNode(type)) {
        return { kind: "intersection", ref: null, members: [] };
      }

      return { kind: "unknown", ref: null, members: [] };
    }
  }

  return null;
}

// ── Parse a contract interface from packages/core/src/contracts/ ─────────────
function loadContractInterface(contractsDir, contractName) {
  // e.g. "HeroBlockProps" → "HeroBlock.ts", "FeaturesBlockProps" → "FeaturesBlock.ts"
  const base = contractName.endsWith("Props")
    ? contractName.slice(0, -5)  // strip "Props"
    : contractName;

  const candidates = [`${base}.ts`, `${contractName}.ts`];
  let filePath = null;
  for (const name of candidates) {
    const p = join(contractsDir, name);
    if (existsSync(p)) { filePath = p; break; }
  }
  if (!filePath) return null;

  const source = readFileSync(filePath, "utf8");
  const sf = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true);

  // Walk all interface declarations (contract file may have helper interfaces)
  for (const node of sf.statements) {
    if (ts.isInterfaceDeclaration(node) && node.name.text === contractName) {
      return node.members
        .filter((m) => ts.isPropertySignature(m) && m.name)
        .map((m) => ({ name: getMemberName(m, sf), optional: !!m.questionToken }))
        .filter((m) => m.name !== null);
    }
  }
  return null;
}

// ── Validate Props members against contract members ───────────────────────────
function validateAgainstContract(propsMembers, contractMembers) {
  const propNames = new Set(propsMembers.map((m) => m.name));
  const missing = contractMembers.filter((m) => !m.optional && !propNames.has(m.name));
  return missing;
}

// ── Main ─────────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const cwdIdx = args.indexOf("--cwd");
const cwd = cwdIdx !== -1 ? resolve(args[cwdIdx + 1]) : process.cwd();

console.log();
console.log(`${c.bold}unholy-doctor v1${c.reset} ${c.gray}— contract validation${c.reset}`);
console.log(`${c.gray}Checking: ${cwd}${c.reset}`);
console.log();

const contractsDir = findContractsDir();
if (!contractsDir) {
  fail("Could not locate packages/core/src/contracts/ — run from monorepo root or a template directory");
  console.log();
  process.exit(1);
}

const blocksDir = join(cwd, "src", "blocks");
if (!existsSync(blocksDir)) {
  ok("No src/blocks/ directory — no overrides to validate");
  console.log();
  process.exit(0);
}

let overrideFiles;
try {
  overrideFiles = readdirSync(blocksDir).filter((f) => f.endsWith(".astro"));
} catch {
  overrideFiles = [];
}

if (overrideFiles.length === 0) {
  ok("No .astro overrides found in src/blocks/");
  console.log();
  process.exit(0);
}

let mismatches = 0;
let unannotated = 0;

for (const file of overrideFiles) {
  const filePath = join(blocksDir, file);
  const source   = readFileSync(filePath, "utf8");
  const fm       = extractFrontmatter(source);

  // Framework blocks (have @block-id) are not user overrides
  if (/@block-id:/i.test(source)) {
    ok(`${file} — framework block, skipped`);
    continue;
  }

  const contractName = parseContractAnnotation(fm);
  if (!contractName) {
    fail(`${file} — missing @override-contract annotation`);
    info(`Add a comment to the frontmatter: // @override-contract: HeroBlockProps`);
    unannotated++;
    continue;
  }

  // Load the declared contract
  const contractMembers = loadContractInterface(contractsDir, contractName);
  if (!contractMembers) {
    warn(`${file} — contract "${contractName}" not found in packages/core/src/contracts/`);
    info(`Available contracts: HeroBlockProps, FeaturesBlockProps, CTABlockProps, ContactFormBlockProps, FAQBlockProps`);
    mismatches++;
    continue;
  }

  // Parse the Props declaration from frontmatter
  const props = extractPropsDeclaration(fm, file);

  if (!props) {
    warn(`${file} — no Props declaration found in frontmatter`);
    info(`Declare your Props type or interface in the frontmatter ---`);
    mismatches++;
    continue;
  }

  // Direct alias (type Props = ContractName) — always satisfies the contract
  if (props.kind === "alias") {
    if (props.ref === contractName) {
      ok(`${file} — ${contractName} ✓ (direct alias)`);
    } else {
      warn(`${file} — Props aliases "${props.ref}" but @override-contract declares "${contractName}"`);
      info(`Either update the annotation or change the alias`);
      mismatches++;
    }
    continue;
  }

  // Intersection type — conservatively pass (cannot statically validate easily)
  if (props.kind === "intersection") {
    ok(`${file} — ${contractName} ✓ (intersection type, skipped deep validation)`);
    continue;
  }

  // Unknown type — warn
  if (props.kind === "unknown") {
    warn(`${file} — Props type is too complex to validate statically`);
    continue;
  }

  // Interface or literal — check required fields
  const required = contractMembers.filter((m) => !m.optional);
  const missing  = validateAgainstContract(props.members, contractMembers);

  if (missing.length === 0) {
    ok(`${file} — ${contractName} ✓ (${required.length} required field${required.length !== 1 ? "s" : ""} present)`);
  } else {
    fail(`${file} — ${contractName} ✗ missing required field${missing.length !== 1 ? "s" : ""}: ${missing.map((m) => `"${m.name}"`).join(", ")}`);
    info(`Required by ${contractName}: ${required.map((m) => m.name).join(", ")}`);
    info(`Declared in Props:           ${props.members.filter((m) => !m.optional).map((m) => m.name).join(", ") || "(none)"}`);
    mismatches++;
  }
}

// ── Summary ───────────────────────────────────────────────────────────────────
console.log();
if (mismatches === 0 && unannotated === 0) {
  console.log(`${c.green}${c.bold}✔ All override contracts valid.${c.reset}`);
  console.log();
  process.exit(0);
} else if (unannotated > 0 && mismatches === 0) {
  console.log(`${c.yellow}${c.bold}⚠ ${unannotated} file${unannotated !== 1 ? "s" : ""} missing @override-contract annotation.${c.reset}`);
  console.log();
  process.exit(2);
} else {
  const total = mismatches + unannotated;
  console.log(`${c.red}${c.bold}✖ ${total} contract issue${total !== 1 ? "s" : ""} found.${c.reset}`);
  console.log();
  process.exit(1);
}
