import { ContactBand } from "@/components/ContactBand";
import { ProjectDeck } from "@/components/ProjectPanel";
import { clientProjects, featuredProjects } from "@/data/projects";

const Projects = () => (
  <>
    <div className="wrap pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pb-36">
      <h1 className="t-page t-page-in">Full-stack web projects</h1>
      <p className="lead mt-5">
        Travel booking, rooftop solar, resort bookings, environmental permits, AI governance, migration and online shopping.
        Open a project to see what it does and the part I built.
      </p>

      <h2 className="sr-only">Featured projects</h2>
      <div className="mt-14 lg:mt-20">
        <ProjectDeck projects={featuredProjects} />
      </div>
    </div>

    <section className="paper band">
      <div className="wrap">
        <h2 className="rise t-section">More client websites</h2>
        <p className="lead mt-4">Websites, online stores and platforms for businesses in India and Australia. Each link opens the live site.</p>
        <ul className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {clientProjects.map((p) => (
            <li key={p.name} className="reveal">
              <a href={p.url} target="_blank" rel="noopener" className="group block">
                <span data-fx className="glow block overflow-hidden rounded-2xl shadow-[0_1.2rem_2.4rem_-1.2rem_rgb(10_32_36/0.45)]">
                  <img
                    src={`/work/${p.image}-640.webp`}
                    alt={`${p.name} website home page`}
                    width={640}
                    height={290}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[640/290] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <h3 className="t-item mt-4 group-hover:text-primary group-hover:underline">
                  {p.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </h3>
              </a>
              <p className="mt-1 text-muted-foreground">{p.description}</p>
              <p className="mt-2 text-base text-muted-foreground">
                {p.sector}, {p.stack}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <ContactBand />
  </>
);

export default Projects;
