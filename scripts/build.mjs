import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const header = readFileSync(new URL("../src/partials/header.html", import.meta.url), "utf8");
const footer = readFileSync(new URL("../src/partials/footer.html", import.meta.url), "utf8");
const pagesDir = new URL("../src/pages/", import.meta.url);
const outDir = new URL("../", import.meta.url);

for (const file of readdirSync(pagesDir)) {
  if (!file.endsWith(".html")) continue;
  let page = readFileSync(join(pagesDir.pathname, file), "utf8");
  page = page.replace("{{HEADER}}", header).replace("{{FOOTER}}", footer);
  writeFileSync(join(outDir.pathname, file), page);
  console.log("built " + file);
}
