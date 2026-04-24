import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const c = {
  reset:  "\x1b[0m",
  bold:   "\x1b[1m",
  cyan:   "\x1b[36m",
  gray:   "\x1b[90m",
  green:  "\x1b[32m",
};

function ask(rl, question, defaultValue) {
  const hint = defaultValue ? ` ${c.gray}(${defaultValue})${c.reset}` : "";
  return rl.question(`  ${c.cyan}?${c.reset} ${question}${hint}: `).then((ans) => ans.trim() || defaultValue || "");
}

async function choose(rl, question, options, defaultIdx = 0) {
  options.forEach((opt, i) => {
    const marker = i === defaultIdx ? `${c.green}›${c.reset}` : " ";
    console.log(`  ${marker} ${i + 1}. ${opt}`);
  });
  const ans = await rl.question(`  ${c.cyan}?${c.reset} ${question} ${c.gray}(1-${options.length})${c.reset}: `);
  const n = parseInt(ans.trim(), 10);
  if (n >= 1 && n <= options.length) return options[n - 1];
  return options[defaultIdx];
}

export async function promptConfig({ dest, templateType, siteName } = {}) {
  const rl = createInterface({ input, output });

  console.log(`${c.bold}프로젝트를 설정합니다${c.reset}`);
  console.log();

  const resolvedDest = dest ?? await ask(rl, "프로젝트 폴더명", "my-site");

  console.log();
  console.log(`  사이트 유형을 선택하세요:`);
  const templateOptions = ["company (회사 홈페이지)", "institution (기관 소개)"];
  const templateChoice = await choose(rl, "사이트 유형", templateOptions, 0);
  const resolvedTemplate = templateType ?? templateChoice.split(" ")[0];

  console.log();
  const resolvedName = siteName ?? await ask(rl, "사이트 이름", resolvedTemplate === "institution" ? "○○기관" : "우리 회사");

  console.log();
  console.log(`  테마를 선택하세요:`);
  const themeOptions = ["default (기본 블루)", "warm (웜 오렌지)", "dark (다크 모드)"];
  const themeChoice = await choose(rl, "테마", themeOptions, 0);
  const theme = themeChoice.split(" ")[0];

  rl.close();

  return {
    dest:         resolvedDest,
    templateType: resolvedTemplate,
    siteName:     resolvedName,
    theme,
    language:     "ko-KR",
  };
}
