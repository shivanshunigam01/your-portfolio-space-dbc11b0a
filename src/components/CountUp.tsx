import { useEffect, useRef } from "react";

/** Counts up once when it scrolls into view. The page itself always contains the real figure. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(value.replace(/\D/g, ""));
    const suffix = value.replace(/[\d,]/g, "");
    let frame = 0;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min((now - start) / 1500, 1);
          el.textContent = Math.round(target * (1 - (1 - t) ** 4)).toLocaleString("en-US") + suffix;
          if (t < 1) frame = requestAnimationFrame(step);
          else el.textContent = value;
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
