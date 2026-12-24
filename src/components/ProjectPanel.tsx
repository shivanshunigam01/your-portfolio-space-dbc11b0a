import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { FeaturedProject } from "@/data/projects";
import { BrowserFrame } from "@/components/BrowserFrame";
import { ProjectImage } from "@/components/ProjectImage";

function ProjectPanel({ project }: { project: FeaturedProject }) {
  return (
    <article
      data-fx
      className="lit group grid overflow-hidden rounded-3xl text-white lg:min-h-[min(41rem,calc(100svh-9rem))] lg:grid-cols-[5fr_7fr]"
      style={{ "--c": project.color } as CSSProperties}
    >
      <div className="flex flex-col p-6 sm:p-10 lg:p-12">
        <h3 className="t-panel">
          <Link to={`/projects/${project.slug}`} className="focus-visible:outline-white">
            {project.name}
          </Link>
        </h3>
        <p className="mt-4 text-xl font-semibold">{project.kind}</p>
        <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-white/90">{project.summary}</p>
        <div className="mt-8 lg:mt-auto">
          <p className="text-base text-white/85">{project.context}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to={`/projects/${project.slug}`}
              className="btn bg-white text-[#0a2024] hover:bg-[#0a2024] hover:text-white focus-visible:outline-white"
            >
              What I built<span className="sr-only"> for {project.name}</span>
            </Link>
            <a
              href={project.url}
              target="_blank"
              rel="noopener"
              className="py-2 font-semibold underline decoration-white/50 decoration-2 underline-offset-4 hover:decoration-white focus-visible:outline-white"
            >
              Visit site<span className="sr-only">: {project.name}, opens in a new tab</span>
            </a>
          </div>
        </div>
      </div>
      <div className="relative min-h-60 sm:min-h-96 lg:min-h-0">
        <div className="shot-tilt absolute left-6 top-2 w-[112%] origin-top-left sm:left-10 lg:left-0 lg:top-14 lg:w-[54rem]">
          <BrowserFrame
            url={project.url}
            className="tilt"
          >
            <ProjectImage image={project.image} sizes="(min-width: 1024px) 864px, 105vw" className="h-auto w-full" />
          </BrowserFrame>
        </div>
      </div>
    </article>
  );
}

export function ProjectDeck({ projects }: { projects: FeaturedProject[] }) {
  const list = useRef<HTMLUListElement>(null);

  // A panel shrinks and dims a little as the next one slides over it.
  useEffect(() => {
    const ul = list.current;
    if (!ul || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stacked = window.matchMedia("(min-width: 1200px) and (min-height: 700px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const items = Array.from(ul.children) as HTMLElement[];
      const tops = items.map((li) => li.getBoundingClientRect().top);
      items.forEach((li, i) => {
        const covered = stacked.matches && i < items.length - 1 ? 1 - (tops[i + 1] - tops[i]) / li.offsetHeight : 0;
        li.style.setProperty("--cover", Math.min(Math.max(covered, 0), 1).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <ul ref={list} className="deck space-y-6 lg:space-y-10">
      {projects.map((p, i) => (
        <li key={p.slug} style={{ "--i": i } as CSSProperties}>
          <ProjectPanel project={p} />
        </li>
      ))}
    </ul>
  );
}
