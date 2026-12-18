// The Funniest Excuse for Missing a Meeting
// slug: u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry, I rehearsed this meeting so well in the shower that my brain marked it attended.";

const chars = [...entry].length;
const words = entry.trim().split(/\s+/).length;
if (!entry.trim() || chars > 150 || words > 20 || entry.includes("\n")) {
  throw new Error(`gate: ${chars}/${words}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
