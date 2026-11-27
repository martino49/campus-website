/* Builds temp copies of the real pages with a measurement script that
   reports scrollWidth vs innerWidth, so horizontal overflow can be
   detected in headless Chromium. Run: node tools/make-measure-harness.js */
const fs = require("fs");
const dir = "tools/_measure";
fs.mkdirSync(dir, { recursive: true });

const pages = ["index", "about", "courses", "admissions", "contact"];
const snippet =
  '<script>window.addEventListener("load",function(){' +
  "var d=document.createElement(\"pre\");d.id=\"m\";" +
  "d.textContent=\"scrollW=\"+document.documentElement.scrollWidth+" +
  "\" innerW=\"+window.innerWidth+\" bodyW=\"+document.body.scrollWidth;" +
  "document.body.appendChild(d)})</script>";

for (const p of pages) {
  const html = fs.readFileSync(`${p}.html`, "utf8");
  fs.writeFileSync(`${dir}/${p}.html`, html.replace("</body>", snippet + "</body>"));
}
console.log(`harness written for: ${pages.join(", ")}`);