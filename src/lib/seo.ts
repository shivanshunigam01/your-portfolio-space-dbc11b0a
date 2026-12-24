import { education } from "@/data/experience";
import { featuredProjects } from "@/data/projects";
import { faqs, services } from "@/data/services";
import { ROUTE_SEO, SITE, SITE_ORIGIN, type RouteMeta } from "@/data/siteConfig";
import { skillGroups } from "@/data/skills";

/** Every indexable page. Drives prerendering and the sitemap. */
export const ALL_PATHS = [...Object.keys(ROUTE_SEO), ...featuredProjects.map((p) => `/projects/${p.slug}`)];

export const absoluteUrl = (path: string) => `${SITE_ORIGIN}${path}`;

const normalise = (pathname: string) => pathname.replace(/\/+$/, "") || "/";

const projectAt = (path: string) => featuredProjects.find((p) => `/projects/${p.slug}` === path);

/** Social preview picture, 1200 x 630. Each project has its own in public/og. */
export function shareImage(path: string) {
  const project = projectAt(path);
  return project
    ? { url: absoluteUrl(`/og/${project.slug}.jpg`), alt: `${project.name}, ${project.kind}, by ${SITE.name}` }
    : { url: absoluteUrl(SITE.ogImage), alt: `${SITE.name}, ${SITE.role}` };
}

export function resolvePage(pathname: string): RouteMeta & { path: string } {
  const path = normalise(pathname);
  const meta = ROUTE_SEO[path] ?? projectAt(path)?.seo;
  if (meta) return { ...meta, path };
  return { path, title: `Page not found | ${SITE.name}`, description: SITE.description, noindex: true };
}

const PERSON_ID = `${SITE_ORIGIN}/#person`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  jobTitle: SITE.role,
  description: SITE.description,
  url: absoluteUrl("/"),
  image: absoluteUrl(SITE.photo),
  email: `mailto:${SITE.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    addressCountry: "IN",
  },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  sameAs: [SITE.linkedin, SITE.github],
  knowsAbout: skillGroups.flatMap((g) => g.skills).slice(0, 30),
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE.name,
  url: absoluteUrl("/"),
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

function breadcrumbs(path: string, name: string) {
  const items = [{ name: "Home", path: "/" }];
  if (path.startsWith("/projects/")) items.push({ name: "Projects", path: "/projects" });
  items.push({ name, path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Structured data for one page. Everything here is also visible on that page. */
export function jsonLdFor(path: string): string {
  const graph: object[] = [person, website];
  const project = projectAt(path);

  if (project) {
    graph.push(breadcrumbs(path, project.name), {
      "@type": "CreativeWork",
      name: `${project.name}: ${project.kind}`,
      url: absoluteUrl(path),
      image: absoluteUrl(`/work/${project.image.base}-${project.image.large}.webp`),
      description: project.seo.description,
      about: { "@type": "WebSite", name: project.name, url: project.url },
      contributor: { "@id": PERSON_ID },
      keywords: project.stack.join(", "),
    });
  } else if (path === "/projects") {
    graph.push(breadcrumbs(path, "Projects"), {
      "@type": "ItemList",
      name: "Featured projects",
      itemListElement: featuredProjects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
        url: absoluteUrl(`/projects/${p.slug}`),
      })),
    });
  } else if (path === "/services") {
    graph.push(
      breadcrumbs(path, "Services"),
      ...services.map((s) => ({
        "@type": "Service",
        name: s.name,
        description: s.description,
        url: absoluteUrl(`/services#${s.id}`),
        provider: { "@id": PERSON_ID },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    );
  } else if (path === "/about") {
    graph.push(breadcrumbs(path, "About"), {
      "@type": "ProfilePage",
      url: absoluteUrl(path),
      dateModified: SITE.updated,
      mainEntity: { "@id": PERSON_ID },
    });
  } else if (path !== "/" && ROUTE_SEO[path]) {
    graph.push(breadcrumbs(path, path.slice(1, 2).toUpperCase() + path.slice(2)));
  }

  // "<" is escaped so page text can never close the script tag.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
