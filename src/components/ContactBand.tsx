import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { SITE } from "@/data/siteConfig";

const HEADING = "Have a product to build or a process to automate?".split(" ");

export function ContactBand() {
  return (
    <section className="mint">
      <div className="wrap band">
        <h2 className="words t-page max-w-[74rem]" style={{ fontSize: "clamp(2.4rem, 1.2rem + 5.2vw, 6rem)" }}>
          {HEADING.map((word, i) => (
            <span key={word + i} style={{ "--i": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </h2>
        <div className="mt-10 grid items-end gap-8 lg:mt-14 lg:grid-cols-[1.4fr_1fr]">
          <p className="lead text-foreground">
            Tell me what you need, who will use it and when. I am available for full-time roles and client projects.
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link to="/contact" className="btn btn-main">
              Contact me
            </Link>
            <a href={SITE.linkedin} target="_blank" rel="noopener" className="btn btn-line">
              View my LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
