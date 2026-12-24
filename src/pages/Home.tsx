import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import { ContactBand } from "@/components/ContactBand";
import { CountUp } from "@/components/CountUp";
import { ClientWall } from "@/components/ClientWall";
import { ProjectDeck } from "@/components/ProjectPanel";
import { ServiceFlow } from "@/components/ServiceFlow";
import { jobs } from "@/data/experience";
import { featuredProjects } from "@/data/projects";
import { SITE } from "@/data/siteConfig";

const proof = [
  { figure: "500,000+", text: "users on a solar platform I built React applications for" },
  { figure: "12,000+", text: "hotels on the map I built for Travelodeal" },
  { figure: "50+", text: "APIs integrated into travel booking applications" },
  { figure: "450,000", text: "records checked every month by an automation I wrote" },
];

const [first, ...rest] = proof;

const Figure = ({ figure, text, big = false }: { figure: string; text: string; big?: boolean }) => (
  <div className="flex flex-col-reverse justify-end">
    <dt className={big ? "lead mt-4 text-foreground" : "mt-1 text-muted-foreground"}>{text}</dt>
    <dd className={big ? "t-page" : "t-section font-bold"} style={big ? { fontSize: "clamp(3.4rem, 1rem + 10vw, 9.5rem)" } : undefined}>
      <CountUp value={figure} />
    </dd>
  </div>
);

const Home = () => (
  <>
    <HeroSection />

    <div className="paper">
      <section aria-label="Results from my work" className="wrap pt-20 sm:pt-28">
        <dl className="grid items-end gap-12 xl:grid-cols-[1fr_20rem] xl:gap-16">
          <Figure {...first} big />
          <div className="grid gap-8 sm:grid-cols-3 xl:grid-cols-1">
            {rest.map((p) => (
              <Figure key={p.figure} {...p} />
            ))}
          </div>
        </dl>
      </section>

      <section className="band wrap">
        <div className="mb-10 grid items-end gap-4 lg:mb-14 lg:grid-cols-2">
          <h2 className="rise t-section">Featured projects</h2>
          <p className="lead">
            Live products for travellers, homeowners, resort guests and public services, with the part I built in each.
          </p>
        </div>
        <ProjectDeck projects={featuredProjects.slice(0, 5)} />
      </section>
    </div>

    <section className="overflow-hidden pt-20 sm:pt-28 lg:pt-36">
      <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
        <h2 className="rise t-section">More client websites</h2>
        <Link to="/projects" className="btn btn-line">
          See all projects
        </Link>
      </div>
      <ClientWall />
    </section>

    <section className="band">
      <div className="wrap">
        <div className="mb-10 grid items-end gap-6 lg:mb-14 lg:grid-cols-2">
          <h2 className="rise t-section">What I can build for you</h2>
          <div>
            <p className="lead">
              I offer AI and automation services as well as full-stack development, so one person can handle the whole
              job.
            </p>
            <Link to="/services" className="link mt-4 inline-block">
              Read about my services
            </Link>
          </div>
        </div>
        <div className="canvas -mx-5 rounded-3xl p-5 sm:mx-0 lg:p-10">
          <ServiceFlow />
        </div>
      </div>
    </section>

    <section className="paper">
      <div className="wrap band grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <img
            src={SITE.photo}
            alt="Shivanshu Nigam at his desk with code on two monitors"
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            className="reveal w-full rounded-3xl"
          />
          <p className="mt-6 text-lg">
            I have an MCA from Vellore Institute of Technology and 3+ years of experience on travel, hospitality, energy
            and public-sector products.
          </p>
          <Link to="/about" className="link mt-4 inline-block">
            More about me
          </Link>
        </div>
        <div>
          <h2 className="rise t-section">Where I have worked</h2>
          <ol className="mt-10 divide-y divide-border">
            {jobs.map((j) => (
              <li key={j.company} className="reveal py-8 first:pt-0">
                <h3 className="text-2xl sm:text-4xl">{j.company}</h3>
                <p className="mt-3 text-lg">
                  <span className="font-semibold">{j.role}</span>, {j.period}
                </p>
                <p className="mt-2 max-w-[38rem] text-muted-foreground">{j.summary}</p>
              </li>
            ))}
          </ol>
          <Link to="/experience" className="btn btn-main mt-6">
            Read my full experience
          </Link>
        </div>
      </div>
    </section>

    <ContactBand />
  </>
);

export default Home;
