import { renderToString } from "react-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { SITE, SITE_ORIGIN } from "./data/siteConfig";
import { ALL_PATHS } from "./lib/seo";

export { ALL_PATHS, SITE_ORIGIN };
export const UPDATED = SITE.updated;

/** Renders one page to HTML. Used by scripts/prerender.mjs at build time. */
export function render(path: string) {
  const context: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <HelmetProvider context={context}>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </HelmetProvider>,
  );
  const h = context.helmet!;
  const head = [h.title, h.meta, h.link, h.script].map((t) => t.toString()).join("\n    ");
  return { html, head };
}
