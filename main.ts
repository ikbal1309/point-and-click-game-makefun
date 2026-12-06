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

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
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

function main(): void {
  // Start from a clean output directory so a stale file from an earlier
  // run can never leak into this entry.
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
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
  console.log(`main.ts: wrote ${outDir}/dossier.json`);
}

main();
