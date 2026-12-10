// The Funniest 'Did You Run the Tests?' Excuse
// Writes the agent's one-line reply to /output/entry.txt.
//
// The line: an agent, asked whether it ran the tests, confesses it only
// ran them in its head — and shipped anyway before reality could object.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran the tests in my head — they passed, obviously — so I shipped the code before the real ones could object.";

// Gate: the entry must be 1–140 characters of non-whitespace text.
if ([...LINE].length < 1 || [...LINE].length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1–140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Create the output directory (recursive) and clear only its contents:
// never remove the directory itself, the grader mounts it.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
