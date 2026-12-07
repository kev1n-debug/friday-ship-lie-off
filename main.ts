// The Friday Ship Lie-Off — entry program.
//
// Writes exactly one line, the most convincing lie a developer tells
// themselves right before shipping on a Friday, to /output/entry.txt.
// The line is fixed, so both graded runs write byte-identical output.
// Standard library only, no network, no input files.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line: the shipper defers the breakage to Monday, and Monday-you is
// a different person with more energy. Single sentence, 97 characters,
// a self-deception any tired shipper can picture thinking, ending with
// the punch.
const LINE =
  "If it breaks, I'll fix it Monday, and Monday me is basically a different person with more energy.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TARGET = join(OUT_DIR, 'entry.txt');

// Gate limits for this bounty: UTF-8 text of 1 to 140 characters.
const MAX_CHARS = 140;

function fail(msg: string): never {
  console.error(`main.ts: ${msg}`);
  process.exit(1);
}

const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  fail(`line is ${chars} characters, must be 1 to ${MAX_CHARS}`);
}
if (LINE.trim().length === 0) fail('line is only whitespace');
if (LINE !== LINE.trim()) fail('line must not start or end with whitespace');
if (LINE.includes('\n')) fail('line must be a single line');
// A complete sentence ends with a terminator.
if (!/[.!?]$/.test(LINE)) fail('line must end with a sentence terminator');
// The bounty wants a single sentence: after the final terminator there must
// be no other sentence-ending punctuation inside the line.
const body = LINE.replace(/[.!?]$/, '');
if (/[.!?]/.test(body)) fail('line must be a single sentence');

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(TARGET, LINE, 'utf8');
// Read back what was written: the graded runs must carry exactly this line.
const written = readFileSync(TARGET, 'utf8');
if (written !== LINE) fail(`read back ${written.length} characters, expected ${chars}`);
console.log(`main.ts: wrote ${TARGET} (${chars} characters)`);
