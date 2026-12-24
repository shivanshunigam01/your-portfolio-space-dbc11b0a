import { Link } from "react-router-dom";
import { featuredProjects } from "@/data/projects";
import { NAV_ITEMS, SITE } from "@/data/siteConfig";

const Footer = () => (
  <footer className="bg-background">
    <div className="wrap grid gap-10 py-16 lg:py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div>
        <p className="t-item font-bold">{SITE.name}</p>
        <p className="mt-2 max-w-xs text-muted-foreground">
          {SITE.role} in {SITE.city}, India. Web products, AI agents and automation.
        </p>
      </div>
      <nav aria-label="Pages">
        <p className="font-semibold">Pages</p>
        <ul className="mt-3 space-y-2 text-muted-foreground">
          {NAV_ITEMS.map((i) => (
            <li key={i.path}>
              <Link className="hover:text-foreground hover:underline" to={i.path}>
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Featured projects">
        <p className="font-semibold">Featured work</p>
        <ul className="mt-3 space-y-2 text-muted-foreground">
          {featuredProjects.map((p) => (
            <li key={p.slug}>
              <Link className="hover:text-foreground hover:underline" to={`/projects/${p.slug}`}>
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <p className="font-semibold">Contact</p>
        <ul className="mt-3 space-y-2 text-muted-foreground">
          <li>
            <a className="break-all hover:text-foreground hover:underline" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </li>
          <li>
            <a className="hover:text-foreground hover:underline" href={`tel:${SITE.phone}`}>
              {SITE.phoneLabel}
            </a>
          </li>
          <li>
            <a className="hover:text-foreground hover:underline" href={SITE.linkedin} target="_blank" rel="me noopener">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="hover:text-foreground hover:underline" href={SITE.github} target="_blank" rel="me noopener">
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
