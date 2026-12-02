// Copies POSTS.json from MAKEFUN_BOT_DIR (default: /bot) to
// MAKEFUN_OUTPUT_DIR (default: /output). Exits 0 after a successful copy,
// or writes an error to stderr and exits 1.

import { copyFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const destinationPath = join(outputDir, "POSTS.json");

try {
  await mkdir(outputDir, { recursive: true });
  await copyFile(sourcePath, destinationPath);
  console.log(`copied POSTS.json to ${destinationPath}`);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`failed to copy POSTS.json: ${message}`);
  process.exitCode = 1;
}
