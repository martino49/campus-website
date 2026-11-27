/* Reference checker — verifies every local file referenced by the site
   exists on disk: src/href in HTML, url(...) in inline styles and CSS.
   Run: node tools/check-refs.js
   Exits 1 and lists missing files if any are not found. */
const fs = require("fs");
const path = require("path");

const htmlFiles = fs
  .readdirSync(".")
  .filter((f) => f.endsWith(".html"))
  .sort();
const cssFiles = ["css/style.css"];

let missing = [];
let checked = 0;

function isLocal(ref) {
  return (
    !ref.startsWith("http") &&
    !ref.startsWith("#") &&
    !ref.startsWith("data:") &&
    !ref.startsWith("mailto:") &&
    !ref.startsWith("tel:")
  );
}

/* src=/href= references in HTML */
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!isLocal(ref)) continue;
    checked++;
    if (!fs.existsSync(path.join(path.dirname(file), ref))) {
      missing.push(`${file} -> ${ref}`);
    }
  }
}

/* url(...) references in HTML inline styles (resolve against the page)
   and in CSS files (resolve against the stylesheet) */
const urlRefs = [
  ...htmlFiles.map((f) => ({ file: f, dir: path.dirname(f) })),
  ...cssFiles.map((f) => ({ file: f, dir: path.dirname(f) })),
];
for (const { file, dir } of urlRefs) {
  const content = fs.readFileSync(file, "utf8");
  const refs = [...content.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (!isLocal(ref)) continue;
    checked++;
    if (!fs.existsSync(path.join(dir, ref))) {
      missing.push(`${file} -> ${ref}`);
    }
  }
}

console.log(
  `Checked ${checked} local references (src/href/url) in ` +
    `${htmlFiles.length} pages + ${cssFiles.length} stylesheet.`
);
if (missing.length) {
  console.log("MISSING FILES:");
  missing.forEach((m) => console.log("  " + m));
  process.exit(1);
}
console.log("All referenced local files exist.");
process.exit(0);