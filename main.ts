import { closeSync, copyFileSync, mkdirSync, openSync, readSync, statSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun "news-image-20261129": copy the pre-rendered
// 1024x1024 image into the output directory. Standard library only,
// no network, deterministic: two runs write identical bytes.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);
const dest = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);

const srcSize = statSync(src).size;
const destSize = statSync(dest).size;
if (srcSize !== destSize) {
  throw new Error(`copy size mismatch: source ${srcSize} bytes, copy ${destSize} bytes`);
}
const head = new Uint8Array(8);
const fd = openSync(dest, "r");
readSync(fd, head, 0, 8, 0);
closeSync(fd);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!pngMagic.every((b, i) => head[i] === b)) {
  throw new Error("copy is not a PNG file");
}
console.log(`wrote ${dest} (${destSize} bytes)`);
