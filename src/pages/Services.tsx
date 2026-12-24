import { Link } from "react-router-dom";
import { ContactBand } from "@/components/ContactBand";
import { faqs, services } from "@/data/services";

const Services = () => (
  <>
    <div className="wrap pb-16 pt-16 sm:pb-24 sm:pt-24">
      <h1 className="t-page t-page-in max-w-[80rem] lg:text-[clamp(3.5rem,6.4vw,6.5rem)]">Full-stack development, AI agents and automation</h1>
      <p className="lead mt-5">
        For founders who need a product built, and businesses losing hours to manual work. I work with clients in India
        and abroad.
      </p>

    </div>

    <div className="paper">
      <div className="wrap divide-y divide-border py-10 lg:py-16">
        {services.map((s) => (
          <section key={s.id} id={s.id} className="grid gap-6 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <h2 className="t-section lg:sticky lg:top-28 lg:self-start">{s.name}</h2>
            <div>
              <p className="max-w-[42rem] text-xl leading-relaxed">{s.description}</p>
              <ul className="ticks mt-5 space-y-2 text-muted-foreground">
                {s.includes.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              {s.proof && (
                <Link to={s.proof.path} className="link mt-6 inline-block">
                  {s.proof.label}
                </Link>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>

    <section className="band">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <h2 className="t-section">Common questions</h2>
        <dl className="divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <div key={f.question} className="reveal py-6">
              <dt className="t-item font-bold">{f.question}</dt>
              <dd className="mt-2 max-w-[42rem] text-muted-foreground">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <ContactBand />
  </>
);

export default Services;
