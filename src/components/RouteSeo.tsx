import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { SITE } from "@/data/siteConfig";
import { absoluteUrl, jsonLdFor, resolvePage } from "@/lib/seo";

/** Title, description, canonical address, social preview and structured data for each page. */
export function RouteSeo() {
  const page = resolvePage(useLocation().pathname);
  const url = absoluteUrl(page.path);
  const image = absoluteUrl(SITE.ogImage);

  if (page.noindex) {
    return (
      <Helmet>
        <title>{page.title}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
    );
  }

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="author" content={SITE.name} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={page.path === "/about" ? "profile" : "website"} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE.name}, ${SITE.role}`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <script type="application/ld+json">{jsonLdFor(page.path)}</script>
    </Helmet>
  );
}
