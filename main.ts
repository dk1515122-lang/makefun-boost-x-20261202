// main.ts — entry for make.fun bounty boost-x-daily-20261202-0600.
// Node 22, standard library only, no network. It copies the repo's
// POSTS.json into the output directory and prints a plain-text action
// log to stdout. It exits 0 on success and 1 on a copy error.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
  console.log(`copied POSTS.json to ${destination}`);
} catch (error) {
  console.error(`failed to copy POSTS.json: ${error}`);
  process.exit(1);
}
