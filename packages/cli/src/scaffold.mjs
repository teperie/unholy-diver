import { cpSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const TEMPLATES_DIR = resolve(__dirname, "../../../templates");

export function getAvailableTemplates() {
  return ["company", "institution"];
}

export async function scaffold({ dest, templateType, siteName, theme, language }) {
  const srcDir = join(TEMPLATES_DIR, templateType);

  if (!existsSync(srcDir)) {
    throw new Error(`Template "${templateType}" not found at ${srcDir}`);
  }

  const destDir = resolve(process.cwd(), dest);

  if (existsSync(destDir)) {
    throw new Error(`Destination "${dest}" already exists`);
  }

  cpSync(srcDir, destDir, {
    recursive: true,
    filter: (src) => !src.includes("node_modules") && !src.includes("dist") && !src.includes(".astro"),
  });

  const configPath = join(destDir, "site.config.json");
  if (existsSync(configPath)) {
    const config = JSON.parse(readFileSync(configPath, "utf8"));
    config.site.name = siteName;
    if (theme) config.theme = { ...config.theme, preset: theme };
    if (language) config.site.language = language;
    writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n");
  }

  return destDir;
}
