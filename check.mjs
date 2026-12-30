// Checks every digest and the index. `node check.mjs` changes nothing; `node check.mjs --write` rebuilds list/site-titles.json, index.json and model/sizes.json.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = import.meta.dirname;
const FOLDERS = ["armory", "bay", "lead", "list", "official", "sheet", "site"];
const problems = [];
const digests = [];
// Every title of the leads in one file, by the lead's file name, so that the app's list of sites can be searched by what is on them.
const titles = Object.fromEntries(
  readdirSync(join(ROOT, "lead")).filter((name) => name.endsWith(".json")).sort().map((name) => {
    const { data } = JSON.parse(readFileSync(join(ROOT, "lead", name), "utf8"));
    return [name.replace(/\.json$/, ""), Object.values(data).flat().join("\n")];
  }),
);
const siteTitles = `${JSON.stringify({ format: 1, id: "list/site-titles", title: "Titles of the works on every site", data: titles })}\n`;
const titlesFile = join(ROOT, "list", "site-titles.json");
if (process.argv.includes("--write")) writeFileSync(titlesFile, siteTitles);
else if (!existsSync(titlesFile) || readFileSync(titlesFile, "utf8") !== siteTitles) problems.push("list/site-titles.json is out of date: run node check.mjs --write");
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
// The size of every print file in bytes, so that the app can say how much a download is.
const stl = readdirSync(join(ROOT, "model")).filter((name) => /\.(stl|zip)$/.test(name)).sort();
const sizes = `${JSON.stringify({ format: 1, sizes: Object.fromEntries(stl.map((name) => [name, statSync(join(ROOT, "model", name)).size])) }, null, 1)}\n`;
for (const [name, text] of [["index.json", index], ["model/sizes.json", sizes]]) {
  const file = join(ROOT, name);
  if (process.argv.includes("--write")) writeFileSync(file, text);
  else if (!existsSync(file) || readFileSync(file, "utf8") !== text) problems.push(`${name} is out of date: run node check.mjs --write`);
}
for (const problem of problems) console.error(problem);
console.log(`${String(digests.length)} digests, ${String(problems.length)} problems`);
process.exit(problems.length === 0 ? 0 : 1);
