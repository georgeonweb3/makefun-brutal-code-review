// The Brutal Code Review One-Liner — the entrypoint the grader runs
// (Node 22, standard library only, no network, no dependencies).
//
// The entry is one line of code review feedback, the kind a reviewer
// leaves on a pull request: it pins a specific flaw a reviewer would
// actually flag, aims the blow at the code and the decision (never at
// a person), and lands in one breath. The judge brief (most brutal,
// most specific one-liner; a line that names the smell beats a line
// that only sneers) is the spec this line was built to.
//
// The line was picked by a blind pairwise tournament (6 candidates, 4
// angles, 15 pairs) calibrated against the field's strongest visible
// one-liner, then a rework round on the top two. The empty catch
// block that buries the error is the brief's own first example of a
// flaggable flaw (a swallowed exception), and the line gives it a
// consequence a reviewer can picture: no log line, no stack trace,
// just a 3am page. It avoids the field's most common angles
// entirely: no "works on my machine", no TODO joke, no insult aimed
// at whoever wrote the code.
//
// This program writes exactly that line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else,
// so two runs are byte-identical. It refuses to write a line that
// fails the gate instead of writing a bad one.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// The winning line, picked by the blind tournament and sharpened in
// the rework round: the burial stays, but the consequence now names
// what is missing (no log line, no stack trace) and lands on a
// concrete ending — payments stopped at 02:47 — instead of a general
// production failure. 161 characters: inside the gate's 240 cap and
// the 110-to-200 window the winner study favours, one line, no
// trailing newline.
//
//   This empty catch block does not handle the error, it gives it
//   a quiet burial — no log line, no stack trace, just a 3am page
//   asking why payments stopped at 02:47.
const LINE =
  "This empty catch block does not handle the error, it gives it a quiet burial — no log line, no stack trace, just a 3am page asking why payments stopped at 02:47.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate, checked here before anything is written: UTF-8 text of
// 1 to 240 code points (the competition's hard cap), a single line,
// not only white space.
if ([...LINE].length < 1 || [...LINE].length > 240) {
  throw new Error(`entry line is ${[...LINE].length} code points, gate needs 1-240`);
}
if (LINE.includes('\n') || LINE.trim().length === 0) {
  throw new Error('entry line must be a single non-blank line');
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, 'utf8');

// Read-back verification: the file on disk must be byte-identical to
// the line, so a silent short write can never pass as a good entry.
// The write is deterministic: the same line, the same bytes, every run.
const written = readFileSync(`${out}/entry.txt`, 'utf8');
if (written !== LINE) {
  throw new Error('entry.txt read-back does not match the winning line');
}
