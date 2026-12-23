// Corre los evals contra el backend real de Tute y guarda evals/results.json.
//
//   npm run evals
//
// Usa la URL de .env.production; TUTE_API_URL la pisa. Hace una llamada por caso,
// con pausas (unos 4 minutos), y consume parte del límite de 20 mensajes por hora por IP.
import { readFile, writeFile } from "node:fs/promises";
import { buildReport } from "./grade.mjs";

const here = (f) => new URL(f, import.meta.url);
const cases = JSON.parse(await readFile(here("cases.json"), "utf8"));
const env = await readFile(here("../.env.production"), "utf8");
const url = process.env.TUTE_API_URL || env.match(/^NEXT_PUBLIC_TUTE_API_URL=(.+)$/m)?.[1].trim();
if (!url) throw new Error("Falta la URL de la API de Tute.");

// Pausa entre casos y reintento ante errores del servidor: una ráfaga de mensajes
// seguidos hace que el backend empiece a responder 500.
const PAUSE_MS = Number(process.env.EVALS_PAUSE_MS || 10_000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ask(question) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: question }),
    signal: AbortSignal.timeout(40_000),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, reply: data.reply ?? "", link: data.link, tools: data.tools };
}

const responses = {};
for (const [i, c] of cases.entries()) {
  if (i > 0) await sleep(PAUSE_MS);
  let r = await ask(c.question);
  if (r.status >= 500) {
    await sleep(60_000);
    r = await ask(c.question);
  }
  // Un error de infraestructura no es un resultado del agente: se corta sin guardar.
  if (r.status !== 200) throw new Error(`HTTP ${r.status} en "${c.id}". No se guardó nada.`);
  responses[c.id] = r;
}

const report = buildReport(cases, responses, new Date().toISOString());
await writeFile(here("results.json"), JSON.stringify(report, null, 2) + "\n");

for (const r of report.results)
  console.log(`${r.passed ? "PASS" : "FAIL"}  ${r.id}${r.passed ? "" : "  -> " + r.failures.join("; ")}`);
const passed = report.results.filter((r) => r.passed).length;
console.log(`\n${passed}/${report.results.length} casos pasan`);
process.exitCode = passed === report.results.length ? 0 : 1;
