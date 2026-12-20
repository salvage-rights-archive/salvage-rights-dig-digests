// Checks every digest and the index. `node check.mjs` changes nothing; `node check.mjs --write` rebuilds index.json.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = import.meta.dirname;
const FOLDERS = ["armory", "bay", "lead", "list", "sheet", "site"];
const problems = [];
const digests = [];
for (const folder of FOLDERS) {
  for (const name of readdirSync(join(ROOT, folder))) {
    const id = `${folder}/${name.replace(/\.json$/, "")}`;
    if (!/^[a-z0-9_-]+\.json$/.test(name)) problems.push(`${folder}/${name}: a name has only a-z, 0-9, - and _`);
    const text = readFileSync(join(ROOT, folder, name), "utf8");
    try {
      const digest = JSON.parse(text);
      if (digest.format !== 1 || digest.id !== id || typeof digest.title !== "string" || digest.data === undefined) problems.push(`${id}: format, id, title or data is wrong`);
      digests.push({ id, title: digest.title, bytes: Buffer.byteLength(text) });
    } catch (error) {
      problems.push(`${id}: ${error.message}`);
    }
    if (/[\w.]+@[\w-]+\.\w+/.test(text)) problems.push(`${id}: holds an e-mail address`);
  }
}
digests.sort((a, b) => (a.id < b.id ? -1 : 1));
const index = `${JSON.stringify({ format: 1, digests }, null, 1)}\n`;
if (process.argv.includes("--write")) writeFileSync(join(ROOT, "index.json"), index);
else if (readFileSync(join(ROOT, "index.json"), "utf8") !== index) problems.push("index.json is out of date: run node check.mjs --write");
for (const problem of problems) console.error(problem);
console.log(`${String(digests.length)} digests, ${String(problems.length)} problems`);
process.exit(problems.length === 0 ? 0 : 1);
