import { clientProjects } from "@/data/projects";

/** Two rows of client sites that slide sideways as the page scrolls. */
export function ClientWall() {
  return (
    <div className="overflow-x-auto overflow-y-hidden pb-4 [scrollbar-width:none]">
      <ul className="drift grid w-max grid-flow-col grid-rows-2 gap-4 px-5 sm:gap-6 sm:px-8">
        {clientProjects.map((p) => (
          <li key={p.name} className="w-[17rem] sm:w-[25rem]">
            <a href={p.url} target="_blank" rel="noopener" className="group relative block overflow-hidden rounded-xl focus-visible:outline-offset-[-3px]">
              <img
                src={`/work/${p.image}-640.webp`}
                alt=""
                width={640}
                height={290}
                loading="lazy"
                decoding="async"
                className="aspect-[640/290] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <span className="block bg-secondary px-4 py-3 text-base font-semibold transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {p.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
