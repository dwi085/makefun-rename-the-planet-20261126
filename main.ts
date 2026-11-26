// Rename the Planet — make.fun entry (program/v1, Node 22+)
// Writes one line, under 200 characters, to /output/entry.txt:
// a funny new name for a planet in our solar system, plus the why,
// in the same breath. The joke must stand alone, no setup, no context.

import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

// Saturn keeps its rings — every single one of them, for billions of
// years. Nobody else in the solar system hoards jewelry like that.
const LINE =
  "Rename Saturn 'The Hoarder' — it kept every ring it ever owned and refuses to throw a single one away.";

const OUT_DIR = "/output";

// Make sure the output directory exists, then clear only its *contents*.
// Never remove /output itself: the grader runs as another user and a
// missing directory breaks its permission to recreate it (GTA 6 r6 lesson).
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Gate check, done by the program itself before writing: the sealed
// scorer only accepts UTF-8 text of 1 to 200 characters, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
import { writeFileSync } from "node:fs";

const length = [...LINE].length;
if (length < 1 || length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-200 gate`);
}

writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
