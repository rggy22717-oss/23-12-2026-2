import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
const root = join(process.cwd(), "dist");
const types = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8" };
const server = createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const safe = normalize(pathname).replace(/^([.][.][/\\])+/, "").replace(/^[/\\]+/, "");
    const file = join(root, safe || "index.html");
    const data = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch { res.writeHead(404); res.end("Not found"); }
});
await new Promise(resolve => server.listen(4173, "127.0.0.1", resolve));
try {
  for (const path of ["/", "/styles.css", "/app.js"]) {
    const response = await fetch("http://127.0.0.1:4173" + path);
    if (response.status !== 200) throw new Error(path + " вернул HTTP " + response.status);
    const body = await response.text();
    if (!body.length) throw new Error(path + " вернул пустой ответ");
    console.log("Smoke OK:", path, response.status, body.length, "bytes");
  }
} finally { server.close(); }