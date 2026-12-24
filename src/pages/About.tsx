import { Link } from "react-router-dom";
import { ContactBand } from "@/components/ContactBand";
import { education } from "@/data/experience";
import { SITE } from "@/data/siteConfig";

const About = () => (
  <>
    <div className="wrap grid items-end gap-12 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:grid-cols-2 lg:gap-20">
      <div>
        <h1 className="t-page t-page-in lg:text-[clamp(3rem,5.2vw,5rem)]">About Shivanshu Nigam</h1>
        <div className="mt-6 max-w-[42rem] space-y-5 text-lg">
          <p>
            I am Shivanshu Nigam, a full-stack software engineer in Ahmedabad, India. I build web products from first idea
            to production: the interface, the APIs, the database and the deployment.
          </p>
          <p>
            At Travelodeal, I built a hotel map covering 12,000+ listings and booking interfaces for flights, hotels and
            cruises. At 200OK Solutions, I worked on booking and guest management for two UK resorts. At AHAsolar, I worked
            on rooftop solar workflows and Goa&rsquo;s environmental clearance portal.
          </p>
          <p>
            I also offer AI and automation services. I have delivered n8n workflows, AI agents, chatbots and AI features
            inside web applications.
          </p>
          <p>
            Before software development, I trained and evaluated AI models as a freelancer for Scale AI, reviewing outputs
            for accuracy and consistency.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/projects" className="btn btn-main">
            See my projects
          </Link>
          <a href={SITE.cv} download className="btn btn-line">
            Download my CV
          </a>
        </div>
      </div>
      <img
        src={SITE.photo}
        alt="Shivanshu Nigam, full-stack software engineer, at his desk"
        width={800}
        height={800}
        className="w-full rounded-3xl lg:sticky lg:top-24 lg:self-start"
      />
    </div>

    <section className="paper band">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 className="t-section">Education</h2>
        <ul className="divide-y divide-border border-y border-border">
          {education.map((e) => (
            <li key={e.degree} className="reveal py-6">
              <h3 className="t-item">{e.degree}</h3>
              <p className="mt-1">{e.school}</p>
              <p className="text-muted-foreground">
                {e.period}. {e.result}.
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <ContactBand />
  </>
);

export default About;
