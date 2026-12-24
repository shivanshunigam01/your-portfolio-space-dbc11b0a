import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HERO_VIDEO } from "@/data/heroVideos";
import { SITE } from "@/data/siteConfig";

/**
 * The text and poster are in the page from the first byte. The film is added
 * afterwards, and skipped for people who prefer less motion or are saving data.
 */
const HeroSection = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saving || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setLoad(true);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <section
      data-fx
      className="glow relative isolate flex -mt-16 min-h-[100svh] items-end overflow-hidden bg-background [--glow-size:34rem] [--glow:hsl(var(--lamp)/0.2)]"
    >
      <div className="hero-media absolute inset-0 -z-20">
      <img
        src="/hero-poster.webp"
        alt=""
        width={1280}
        height={720}
        {...{ fetchpriority: "high" }}
        className="absolute inset-0 h-full w-full object-cover object-[78%_30%]"
      />
      {load && (
        <video
          ref={video}
          src={HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover object-[78%_30%] transition-opacity duration-700 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background from-5% via-background/70 via-45% to-background/10"
      />

      <div className="wrap pb-10 pt-32 sm:pb-14">
        <h1>
          <span className="hero-name block">Shivanshu Nigam</span>{" "}
          <span className="t-section mt-6 block max-w-[46rem] sm:mt-8">builds web products and AI automation.</span>
        </h1>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <p className="max-w-[38rem] text-lg sm:text-xl sm:leading-relaxed">
            I am a full-stack software engineer in Ahmedabad, India. I work with React, Next.js, Node.js and n8n, from
            the first screen to the production server.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/projects" className="btn btn-main">
              See my projects
            </Link>
            <a href={SITE.cv} download className="btn btn-line bg-background/60">
              Download my CV
            </a>
          </div>
        </div>
      </div>

      {playing && (
        <button
          type="button"
          onClick={toggle}
          className="absolute right-5 top-20 rounded-lg sm:right-8 lg:right-12 bg-background/80 px-3 py-2 text-sm font-semibold hover:bg-background"
        >
          {paused ? "Play video" : "Pause video"}
        </button>
      )}
    </section>
  );
};

export default HeroSection;
