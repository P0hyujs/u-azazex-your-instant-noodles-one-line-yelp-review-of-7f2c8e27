// Instant noodles' Yelp review of the person who boils them at 2am.
// Writes entry.txt (1–199 characters) to $MAKEFUN_OUTPUT_DIR (default ./out).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★★☆☆ Third night this week he chose me over sleep, a real meal, and the essay due at nine — flattering, until I realized I'm not his favorite. I'm his only plan.";

const charCount = [...LINE].length;
if (charCount < 1 || charCount > 199 || LINE.includes("\n")) {
  throw new Error(`entry line out of gate: ${charCount} characters (gate 1-199, one line)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${charCount} characters) to ${outDir}`);
