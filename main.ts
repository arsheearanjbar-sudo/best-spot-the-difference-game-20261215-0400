// Entry point for The Night Conservatory on make.fun.
// Copies the static game and its screenshots into the output
// directory, then writes dossier.json with the vendored builder.
// Node 22, standard library only, deterministic output.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const entryDir = import.meta.dirname;

mkdirSync(outputDir, { recursive: true });

for (const folder of ['game', 'screenshots']) {
  const destination = join(outputDir, folder);
  rmSync(destination, { recursive: true, force: true });
  cpSync(join(entryDir, folder), destination, { recursive: true });
}

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('Wrote dossier.json (' + dossier.length + ' bytes) to ' + outputDir);
