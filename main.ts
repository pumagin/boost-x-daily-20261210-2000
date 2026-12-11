// Boost-X entry for make.fun (Node 22, standard library only).
// Copies POSTS.json from the repository root to the output directory
// and exits 0. The entry is the posts themselves: four quote posts on X,
// each answering a different one of make.fun's newest posts on @makefunai.
// Nothing this program writes is scored; the house reads POSTS.json from
// the repository and the posts' counts from X.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The repository root is the directory holding this file, so the program
// works no matter which directory it is launched from.
const REPO_ROOT = dirname(fileURLToPath(import.meta.url));

// Where POSTS.json lives: the grader's bot directory when set, else the
// repository root.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? REPO_ROOT;

// Where to write: the grader's output directory when set; unset means
// ./out under the repository root; a relative path resolves from the
// repository root; an absolute path is used as-is.
const OUTPUT_DIR = (() => {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  if (raw === undefined) return join(REPO_ROOT, 'out');
  if (isAbsolute(raw)) return raw;
  return resolve(REPO_ROOT, raw);
})();

mkdirSync(OUTPUT_DIR, { recursive: true });

// Refuse to hand in a malformed list: POSTS.json must parse as JSON with
// a "posts" array, so a typo fails loudly here instead of at the gate.
const parsed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must hold {"posts": [...]}; refusing to copy it.');
  process.exit(1);
}

copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));

// Confirm the copy landed byte-identical before reporting success.
const source = readFileSync(join(BOT_DIR, 'POSTS.json'));
const written = readFileSync(join(OUTPUT_DIR, 'POSTS.json'));
if (!source.equals(written)) {
  console.error('POSTS.json copy does not match the source; refusing to exit 0.');
  process.exit(1);
}
