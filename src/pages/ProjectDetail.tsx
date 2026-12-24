import type { CSSProperties } from "react";
import { Link, useParams } from "react-router-dom";
import { ContactBand } from "@/components/ContactBand";
import { BrowserFrame } from "@/components/BrowserFrame";
import { ProjectImage } from "@/components/ProjectImage";
import { featuredProjects } from "@/data/projects";
import NotFound from "@/pages/NotFound";

const ProjectDetail = () => {
  const { slug } = useParams();
  const index = featuredProjects.findIndex((p) => p.slug === slug);
  if (index < 0) return <NotFound />;

  const p = featuredProjects[index];
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <article>
      <header className="lit -mt-16 pt-16 text-white" style={{ "--c": p.color } as CSSProperties}>
        <div className="wrap pt-10 sm:pt-14">
          <nav aria-label="Breadcrumb">
            <Link to="/projects" className="font-semibold underline decoration-white/50 decoration-2 underline-offset-4 hover:decoration-white focus-visible:outline-white">
              All projects
            </Link>
          </nav>
          <h1 className="mt-8">
            <span className="t-page t-page-in block">{p.name}</span>{" "}
            <span className="mt-4 block text-2xl font-semibold tracking-normal">{p.kind}</span>
          </h1>
          <p className="mt-5 max-w-[42rem] text-lg text-white/90">{p.summary}</p>
          <a
            href={p.url}
            target="_blank"
            rel="noopener"
            className="btn mt-7 bg-white text-black hover:bg-white/85 focus-visible:outline-white"
          >
            Visit {p.name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <div aria-hidden className="h-[clamp(8rem,28vw,26rem)]" />
        </div>
      </header>
      <div className="paper flow-root">
        <div data-fx className="wrap relative">
          <BrowserFrame url={p.url} className="tilt relative -mt-[clamp(6rem,24vw,22rem)]">
            <ProjectImage image={p.image} eager sizes="(min-width: 1408px) 1312px, 94vw" className="h-auto w-full" />
          </BrowserFrame>
        </div>

      <div className="wrap band grid gap-12 lg:grid-cols-[1.8fr_1fr] lg:gap-20">
        <div className="space-y-12">
          <section>
            <h2 className="rise t-section">What it does</h2>
            <p className="mt-4 max-w-[42rem] text-lg">{p.about}</p>
          </section>
          <section>
            <h2 className="rise t-section">What I worked on</h2>
            <ul className="ticks mt-5 max-w-[42rem] space-y-3 text-lg">
              {p.work.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </section>
          {p.note && <p className="max-w-[42rem] text-base text-muted-foreground">{p.note}</p>}
        </div>
        <dl className="h-fit space-y-6 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-1">
          <div>
            <dt className="font-semibold">My role</dt>
            <dd className="mt-1 text-muted-foreground">{p.role}</dd>
          </div>
          <div>
            <dt className="font-semibold">Context</dt>
            <dd className="mt-1 text-muted-foreground">{p.context}</dd>
          </div>
          <div>
            <dt className="font-semibold">Technology</dt>
            <dd className="mt-1 text-muted-foreground">{p.stack.join(", ")}</dd>
          </div>
        </dl>
      </div>
      </div>

      <Link
        to={`/projects/${next.slug}`}
        className="lit group relative block overflow-hidden text-white focus-visible:outline-offset-[-6px] focus-visible:outline-white"
        style={{ "--c": next.color } as CSSProperties}
      >
        <span className="wrap grid items-center gap-8 py-16 lg:h-[26rem] lg:grid-cols-2 lg:py-0">
          <span>
            <span className="text-lg">Next project</span>
            <span className="t-panel mt-3 block font-bold">{next.name}</span>
            <span className="mt-4 block text-xl font-semibold">{next.kind}</span>
          </span>
          <span className="hidden lg:block">
            <img
              src={`/work/${next.image.base}-640.webp`}
              alt=""
              width={640}
              height={400}
              loading="lazy"
              className="shot absolute top-16 w-[44rem] rounded-xl transition-transform duration-500 group-hover:-translate-y-4"
            />
          </span>
        </span>
      </Link>
      <ContactBand />
    </article>
  );
};

export default ProjectDetail;
