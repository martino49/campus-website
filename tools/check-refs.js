/* Reference checker — verifies every local file referenced by an
   HTML page (src/href) exists on disk. Run: node tools/check-refs.js
   Exits 1 and lists missing files if any are not found. */
const fs = require("fs");
const path = require("path");

const htmlFiles = fs
  .readdirSync(".")
  .filter((f) => f.endsWith(".html"))
  .sort();

let missing = [];
let checked = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (
      ref.startsWith("http") ||
      ref.startsWith("#") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("tel:")
    ) {
      continue;
    }
    checked++;
    if (!fs.existsSync(path.join(path.dirname(file), ref))) {
      missing.push(`${file} -> ${ref}`);
    }
  }
}

console.log(`Checked ${checked} local references in ${htmlFiles.length} pages.`);
if (missing.length) {
  console.log("MISSING FILES:");
  missing.forEach((m) => console.log("  " + m));
  process.exit(1);
}
console.log("All referenced local files exist.");
process.exit(0);