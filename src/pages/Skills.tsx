import type { CSSProperties } from "react";
import { ContactBand } from "@/components/ContactBand";
import { skillGroups } from "@/data/skills";

const Skills = () => (
  <>
    <div className="wrap pb-16 pt-16 sm:pb-24 sm:pt-24">
      <h1 className="t-page t-page-in">Full-stack and AI skills</h1>
      <p className="lead mt-5">The tools I use, grouped by job, with where I have used them.</p>

    </div>

    <div className="paper">
      <div className="wrap divide-y divide-border py-10 lg:py-16">
        {skillGroups.map((g) => (
          <section key={g.name} className="grid gap-6 py-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-16">
            <h2 className="t-section">{g.name}</h2>
            <div>
              <ul className="flex flex-wrap gap-2.5">
                {g.skills.map((s, i) => (
                  <li key={s} style={{ "--i": i } as CSSProperties} className="chip rounded-xl bg-card px-4 py-2.5 text-lg font-semibold sm:text-xl">
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-muted-foreground">{g.used}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
    <ContactBand />
  </>
);

export default Skills;
