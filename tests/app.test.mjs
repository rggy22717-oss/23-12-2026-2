import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
test("главная страница содержит все секции учебного задания", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  for (const id of ["pipeline", "levels", "checks", "guide"]) assert.ok(html.includes('id="' + id + '"'), "Нет секции " + id);
});
test("описаны все шесть этапов pipeline и их критерии", async () => {
  const js = await readFile(new URL("../app.js", import.meta.url), "utf8");
  for (const name of ["Commit", "Install", "Lint / Test", "Build", "Deploy", "Smoke test"]) assert.ok(js.includes(name), "Нет этапа " + name);
  for (const field of ["criteria", "failure", "dependency", "input", "output"]) assert.ok(js.includes(field), "Нет поля " + field);
});
test("проверка готовности интерактивна и имеет сброс", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const js = await readFile(new URL("../app.js", import.meta.url), "utf8");
  assert.match(html, /class="readiness-check"/);
  assert.match(js, /reset-checks/);
  assert.match(js, /updateReadiness/);
});
