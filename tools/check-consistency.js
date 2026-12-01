/* Cross-page consistency check — every page must share the same
   header, footer, credits line, and asset links. The site has no
   JavaScript, so a <script> tag counts as a problem.
   Run: node tools/check-consistency.js */
const fs = require("fs");

const pages = fs.readdirSync(".").filter((f) => f.endsWith(".html")).sort();
const problems = [];

for (const file of pages) {
  const html = fs.readFileSync(file, "utf8");

  if (!html.includes('lang="en"')) problems.push(`${file}: missing lang="en"`);
  if (!/<title>/.test(html)) problems.push(`${file}: missing <title>`);
  if (!/name="description"/.test(html)) problems.push(`${file}: missing meta description`);
  if (!html.includes('href="css/style.css"')) problems.push(`${file}: missing stylesheet link`);
  if (/<\s*script/i.test(html)) problems.push(`${file}: has a <script> tag (site is JS-free)`);

  const navLinks = [...html.matchAll(/<li><a(?: class="active")? href="(\w+\.html)">(\w+)<\/a><\/li>/g)];
  if (navLinks.length !== 5) problems.push(`${file}: expected 5 nav links, found ${navLinks.length}`);
  if (!/ class="active"/.test(html)) problems.push(`${file}: no active nav link for this page`);

  if (!html.includes("© 2026 Harambee University")) problems.push(`${file}: footer missing copyright line`);
  if (!html.includes("IMAGE-CREDITS.md")) problems.push(`${file}: footer missing credits line`);
  if (!html.includes("Harambee University")) problems.push(`${file}: missing school name`);

  for (const tag of ["header", "nav", "main", "footer"]) {
    if (!new RegExp(`<${tag}[ >]`).test(html) || !html.includes(`</${tag}>`)) {
      problems.push(`${file}: missing <${tag}>`);
    }
  }
}

console.log(`Checked ${pages.length} pages: ${pages.join(", ")}`);
if (problems.length) {
  console.log("PROBLEMS:");
  problems.forEach((p) => console.log("  " + p));
  process.exit(1);
}
console.log("All pages consistent: nav, footer, credits, assets, semantics.");
process.exit(0);