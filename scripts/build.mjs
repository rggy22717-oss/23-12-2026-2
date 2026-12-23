import { cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import { join } from "node:path";
const output = "dist";
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const file of ["index.html", "styles.css", "app.js"]) {
  await cp(file, join(output, file));
  const info = await stat(join(output, file));
  if (!info.size) throw new Error("Пустой файл сборки: " + file);
}
const html = await readFile(join(output, "index.html"), "utf8");
if (!html.includes("./styles.css") || !html.includes("./app.js")) throw new Error("В HTML отсутствуют подключения ресурсов.");
console.log("Build OK: dist создана, HTML и ресурсы на месте.");