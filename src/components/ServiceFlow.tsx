import type { CSSProperties } from "react";
import { Bot, Boxes, Code2, Plug, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "@/data/services";

/**
 * The services drawn as a workflow canvas, like the n8n automations they describe.
 * Products on the left feed integrations, which feed agents and automations.
 * Positions are percentages of the canvas and only apply on wide screens.
 */
const NODES = [
  { x: 70, y: 2, icon: Bot },
  { x: 70, y: 60, icon: Workflow },
  { x: 0, y: 2, icon: Code2 },
  { x: 0, y: 60, icon: Boxes },
  { x: 35, y: 31, icon: Plug },
];
const WIRES = [
  "M30 21 C33.5 21 31.5 50 35 50",
  "M30 79 C33.5 79 31.5 50 35 50",
  "M65 50 C68.5 50 66.5 21 70 21",
  "M65 50 C68.5 50 66.5 79 70 79",
];

export function ServiceFlow() {
  return (
    <div className="relative xl:h-[43rem]">
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full xl:block" fill="none">
        {WIRES.map((d, i) => (
          <g key={d} strokeWidth={3} strokeLinecap="round">
            <path d={d} vectorEffect="non-scaling-stroke" stroke="hsl(var(--input))" />
            <path
              d={d}
              pathLength={100}
              vectorEffect="non-scaling-stroke"
              stroke="hsl(var(--lamp))"
              className="pulse motion-reduce:hidden"
              style={{ animationDelay: `${i < 2 ? i * -1.6 : -0.8 + i * -1.6}s` }}
            />
          </g>
        ))}
      </svg>
      <ul className="grid gap-4 sm:grid-cols-2 xl:block">
        {services.map((s, i) => {
          const { x, y, icon: Icon } = NODES[i];
          return (
            <li
              key={s.id}
              className="reveal xl:absolute xl:left-[var(--x)] xl:top-[var(--y)] xl:h-[38%] xl:w-[30%]"
              style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}
            >
              <Link
                to={`/services#${s.id}`}
                data-fx
                className="glow group flex h-full flex-col rounded-2xl border-2 border-input bg-card p-6 transition-colors hover:border-primary hover:bg-secondary"
              >
                <Icon aria-hidden className="h-8 w-8 shrink-0 transition-transform duration-300 group-hover:scale-125 text-lamp" strokeWidth={1.75} />
                <h3 className="t-item mt-4 group-hover:text-primary">{s.name}</h3>
                <p className="mt-2 text-muted-foreground">{s.short}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
