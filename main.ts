// Alfie, the microwave's best excuse: writes the one-line entry to entry.txt.
import { mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const ENTRY =
  "I spun your soup for two minutes and warmed absolutely nothing, because the magnetron retired last Tuesday and nobody told the plate.";

function resolveFromScriptDir(p: string): string {
  return resolve(scriptDir, p);
}

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) {
    return join(resolveFromScriptDir(makefunDir), "entry.txt");
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return resolveFromScriptDir(outputPath);
  }

  const arg = process.argv[2];
  if (arg) {
    const candidate = resolveFromScriptDir(arg);
    try {
      if (statSync(candidate).isDirectory()) {
        return join(candidate, "entry.txt");
      }
    } catch {
      // Path does not exist yet: treat it as a file path.
    }
    return candidate;
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
