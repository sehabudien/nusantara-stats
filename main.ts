// Arunika — Statistics of Indonesia (Node 22, standard library only).
//
// The entry is a static site in app/ (plain files, no build step, nothing
// fetched over the network) plus real renders of it in screenshots/. This
// program hands it in: it copies app/ and screenshots/ from beside this file
// to /output and writes /output/dossier.json with buildDossier from the
// vendored make.fun library. Leave vendor/makefun-frontend.ts unchanged: the
// scorer requires dossier.json to be byte for byte what its own copy writes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The whole site ships as files, so the hand-in is a copy, not a build.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });

// Screenshots are real renders of app/ taken in a browser (see shots.json in
// the repository's history notes); they ride along unchanged.
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files and directories in app/ or 16 MiB of app
// files, counted beside /output's own 1000-entry cap).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log('Arunika handed in: app/ + screenshots/ copied, dossier.json written to ' + out);

// Read the hand-in back and say what it holds, so a broken copy fails loudly
// here instead of silently at the gate.
const dossierBytes = statSync(join(out, 'dossier.json')).size;
const dossier = JSON.parse(readFileSync(join(out, 'dossier.json'), 'utf8'));
const shotFiles = readdirSync(join(out, 'screenshots')).filter((f) => !f.startsWith('.'));
const appFiles = readdirSync(join(out, 'app'));
console.log(
  'hand-in check: dossier.json ' + dossierBytes + ' bytes, ' +
  shotFiles.length + ' screenshots (' + shotFiles.join(', ') + '), ' +
  appFiles.length + ' files in app/, dossier covers ' +
  (dossier.images ? dossier.images.length : 0) + ' images',
);
