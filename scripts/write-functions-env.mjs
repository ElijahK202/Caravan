// Writes functions/.env from the secrets named on the command line, skipping empty ones.
// Values are trimmed (a secret pasted with a trailing newline breaks the dotenv file)
// and double-quoted with escapes, so any character is safe.
import { writeFileSync } from "node:fs";
const lines = [];
for (const k of process.argv.slice(2)) {
  const v = String(process.env[k] || "").trim();
  if (!v) continue;
  if (/[\r\n]/.test(v)) { console.error(`${k} has a line break in the middle; re-save that GitHub secret on one line.`); process.exit(1); }
  lines.push(`${k}="${v.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`);
}
writeFileSync("functions/.env", lines.join("\n") + "\n");
console.log("functions/.env:", lines.map(l => l.split("=")[0]).join(", "));
