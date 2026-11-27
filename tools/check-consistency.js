/* Cross-page consistency check — every page must share the same
   header, footer, credits line, and asset links.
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
  if (!html.includes('src="js/main.js"')) problems.push(`${file}: missing script tag`);

  const navLinks = [...html.matchAll(/<li><a href="(\w+\.html)">(\w+)<\/a><\/li>/g)];
  if (navLinks.length !== 5) problems.push(`${file}: expected 5 nav links, found ${navLinks.length}`);

  if (!html.includes('id="year"')) problems.push(`${file}: footer missing year span`);
  if (!html.includes("IMAGE-CREDITS.md")) problems.push(`${file}: footer missing credits line`);
  if (!html.includes("Silverpine University")) problems.push(`${file}: missing school name`);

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