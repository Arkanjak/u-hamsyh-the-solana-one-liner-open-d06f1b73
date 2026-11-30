import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch =
  "Solana is the internet's express lane: send money, play games, and use apps anywhere in under a second for less than a penny, with no banks and no waiting.";

if (pitch.length > 200) {
  throw new Error("pitch exceeds 200 characters");
}

const outDir = existsSync("/output") ? "/output" : import.meta.dirname;
writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
