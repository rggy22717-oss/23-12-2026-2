import { readFile } from "node:fs/promises";
const files = ["index.html", "styles.css", "app.js"];
const errors = [];
for (const file of files) {
  try {
    const source = await readFile(file, "utf8");
    if (!source.trim()) errors.push(file + ": файл пустой");
    if (file === "index.html") {
      for (const required of ['id="pipeline"', 'id="levels"', 'id="checks"', 'id="guide"', 'src="./app.js"', 'href="./styles.css"']) {
        if (!source.includes(required)) errors.push("index.html: отсутствует " + required);
      }
    }
    if (file === "app.js") {
      for (const required of ["function showStage", "function updateReadiness", "addEventListener"]) {
        if (!source.includes(required)) errors.push("app.js: отсутствует " + required);
      }
    }
  } catch { errors.push(file + ": файл не найден"); }
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Lint OK: структура проекта и обязательные элементы проверены.");