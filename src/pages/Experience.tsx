import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ContactBand } from "@/components/ContactBand";
import { jobs } from "@/data/experience";
import { featuredProjects } from "@/data/projects";
import { SITE } from "@/data/siteConfig";

const Experience = () => (
  <>
    <div className="wrap pb-16 pt-16 sm:pb-24 sm:pt-24">
      <h1 className="t-page t-page-in">Software engineering experience</h1>
      <p className="lead mt-5">
        3+ years of software development for travel, hospitality, energy and public-sector platforms, after freelance AI
        training work.
      </p>
      <a href={SITE.cv} download className="btn btn-line mt-7">
        Download my CV
      </a>

    </div>

    <div className="paper">
      <ol className="wrap divide-y divide-border py-10 lg:py-16">
        {jobs.map((j) => (
          <li key={j.company} className="grid gap-8 py-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-20">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h2 className="t-section">{j.company}</h2>
              <p className="mt-3 text-lg font-semibold">{j.role}</p>
              <p className="mt-1 text-muted-foreground">{j.period}</p>
              <p className="text-muted-foreground">{j.place}</p>
            </div>
            <div>
              <p className="max-w-[42rem] text-xl font-semibold leading-relaxed">{j.summary}</p>
              <ul className="ticks mt-5 max-w-[42rem] space-y-3">
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="mt-6 text-base text-muted-foreground">Technology: {j.stack.join(", ")}</p>
              {j.projects.length > 0 && (
                <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                  {featuredProjects
                    .filter((p) => j.projects.includes(p.slug))
                    .map((p) => (
                      <li key={p.slug} className="reveal">
                        <Link to={`/projects/${p.slug}`} className="lit group block overflow-hidden rounded-2xl text-white" style={{ "--c": p.color } as CSSProperties}>
                          <span className="t-item block px-5 pb-4 pt-5 font-bold">{p.name}</span>
                          <img
                            src={`/work/${p.image.base}-640.webp`}
                            alt={p.image.alt}
                            width={640}
                            height={400}
                            loading="lazy"
                            className="ml-5 aspect-[16/8] w-full rounded-tl-lg object-cover object-left-top transition-transform duration-500 group-hover:-translate-x-2"
                          />
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
    <ContactBand />
  </>
);

export default Experience;
