// The Lantern Keeper — entrypoint (Node 22, standard library only).
//
// Hands the game in: copies this repository's game/ and screenshots/ into
// the output directory and writes /output/dossier.json with the vendored
// make.fun library, so the sealed scorer can check the entry and the judge
// can read it. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output must be byte-identical across runs: the copy is a plain
// recursive copy and buildDossier is deterministic, so two runs of this
// program over the same commit write the same bytes.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the competition's gate: the dossier text cap, at most four
// screenshots of 256 KiB, and game/ within 993 entries / 48 MiB / 1,000
// byte paths, so the whole output stays under the platform's own limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) {
    throw new Error(`main.ts: ${name}/ is missing beside main.ts`);
  }
  cpSync(src, join(outDir, name), { recursive: true });
}

// The grader's /output is a mount point owned by root: the program may
// write inside it but can never remove, rename or chmod /output itself
// (rmSync(outDir) fails EACCES and the run exits 1). So clear only the
// entries inside it, never the directory itself. The grader starts with
// an empty /output, so this is a no-op there; outside the grader it keeps
// a stale file from an earlier run out of the entry.
function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

// The grader reads /output as another user, so every file it leaves must
// be mode 0644 and every directory mode 0755. Copies out of the read-only
// repository arrive as 0444/0555, which are readable but not the stated
// modes, so normalise them after copying.
function normaliseModes(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      normaliseModes(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}

function main(): void {
  clearOutputDir(outDir);
  copyTree("game");
  copyTree("screenshots");
  try {
    writeFileSync(join(outDir, "dossier.json"), buildDossier(outDir, caps));
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`main.ts: no dossier.json written: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  normaliseModes(outDir);
  console.log(`main.ts: wrote ${outDir}/dossier.json`);
}

main();
