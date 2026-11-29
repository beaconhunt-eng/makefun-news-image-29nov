import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

// Tiny local static server for previewing the design. Run:
//   node serve.ts
// then open 127.0.0.1:8129/ in a browser.
const root = new URL(".", import.meta.url).pathname;
const port = Number(process.env.PORT ?? 8129);

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".json": "application/json; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
};

const server = createServer((req, res) => {
  const raw = (req.url ?? "/").split("?")[0];
  const rel = raw === "/" ? "/design.html" : raw;
  const file = join(root, decodeURIComponent(rel));
  if (!file.startsWith(root) || !existsSync(file)) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("not found\n");
    return;
  }
  res.writeHead(200, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
    "cache-control": "no-store",
  });
  res.end(readFileSync(file));
});

server.listen(port, "127.0.0.1", () => {
  console.log(`preview at 127.0.0.1:${port}/`);
});
