#!/usr/bin/env node
import { scaffold, getAvailableTemplates } from "./scaffold.mjs";
import { promptConfig } from "./prompts.mjs";

const c = {
  reset:  "\x1b[0m",
  bold:   "\x1b[1m",
  green:  "\x1b[32m",
  cyan:   "\x1b[36m",
  yellow: "\x1b[33m",
  gray:   "\x1b[90m",
};

const args = process.argv.slice(2);

// parse: create-unholy-diver [dest] [--type company] [--theme default] [--lang ko-KR] [--name "My Site"]
let dest       = args.find((a) => !a.startsWith("-")) ?? null;
let typeArg    = argValue(args, "--type");
let themeArg   = argValue(args, "--theme");
let langArg    = argValue(args, "--lang");
let nameArg    = argValue(args, "--name");
const yesFlag  = args.includes("--yes") || args.includes("-y");

function argValue(argv, flag) {
  const i = argv.indexOf(flag);
  return i !== -1 ? argv[i + 1] : null;
}

console.log();
console.log(`${c.bold}create-unholy-diver${c.reset} ${c.gray}v0.1.0${c.reset}`);
console.log(`${c.gray}홈페이지 제작 프레임워크 스캐폴더${c.reset}`);
console.log();

try {
  let config;
  if (yesFlag && dest && typeArg) {
    config = {
      dest,
      templateType: typeArg,
      siteName:     nameArg ?? "My Site",
      theme:        themeArg ?? "default",
      language:     langArg ?? "ko-KR",
    };
  } else {
    config = await promptConfig({ dest, templateType: typeArg, siteName: nameArg });
  }

  console.log();
  process.stdout.write(`${c.cyan}  Scaffolding "${config.templateType}" template...${c.reset}\n`);

  const destDir = await scaffold(config);

  console.log(`  ${c.green}✔${c.reset}  Created ${c.bold}${config.dest}${c.reset}`);
  console.log();
  console.log(`${c.bold}Next steps:${c.reset}`);
  console.log(`  ${c.gray}cd${c.reset} ${config.dest}`);
  console.log(`  ${c.gray}pnpm install${c.reset}`);
  console.log(`  ${c.gray}pnpm dev${c.reset}`);
  console.log();
  console.log(`${c.gray}Edit ${c.reset}${c.bold}site.config.json${c.reset}${c.gray} to customise your site.${c.reset}`);
  console.log();
} catch (err) {
  console.error(`\n  ${c.yellow}Error:${c.reset} ${err.message}\n`);
  process.exit(1);
}
