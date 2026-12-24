/**
 * Turns the built single-page app into one real HTML file per page, so search engines and
 * link previews get each page's own text, title and address without running JavaScript.
 * Also writes sitemap.xml and a 404 page. Runs as the last step of `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssr = path.join(root, "node_modules", ".prerender");

const { render, ALL_PATHS, SITE_ORIGIN, UPDATED } = await import(
  pathToFileURL(path.join(ssr, "entry-server.js")).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
for (const marker of ["<!--app-head-->", "<!--app-html-->"]) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`);
}

function write(file, route) {
  const { html, head } = render(route);
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // Function replacements, so "$" in page text is never treated as a pattern.
  fs.writeFileSync(out, template.replace("<!--app-head-->", () => head).replace("<!--app-html-->", () => html));
}

for (const route of ALL_PATHS) write(route === "/" ? "index.html" : `${route.slice(1)}.html`, route);
write("404.html", "/404");

const urls = ALL_PATHS.map((p) => `  <url>\n    <loc>${SITE_ORIGIN}${p}</loc>\n    <lastmod>${UPDATED}</lastmod>\n  </url>`);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);

fs.rmSync(ssr, { recursive: true, force: true });
console.log(`Prerendered ${ALL_PATHS.length} pages, 404.html and sitemap.xml`);
