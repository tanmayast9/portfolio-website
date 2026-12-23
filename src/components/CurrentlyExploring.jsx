import { exploring } from "../data/content";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

const iconPaths = [
  "M4 19V5M4 19H20M7 16L10 12L13 14L17 8L20 10",
  "M5 10H19V20H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V16",
  "M3 4H21V10H3ZM3 14H21V20H3ZM7 7H7.01M7 17H7.01",
  "M4 5H20V15H4ZM8 19H16M12 15V19M8 9H16M8 12H13",
];

export default function CurrentlyExploring() {
  return (
    <section id="exploring" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionLabel index="06" title="CURRENTLY EXPLORING" />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-offwhite">
            Currently Exploring.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Things I'm learning, experimenting with and trying to understand.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {exploring.map((topic, index) => (
            <Reveal key={topic.title} delay={index * 0.05}>
              <article className="group h-full border border-[var(--color-line)] p-8 transition-colors hover:border-accent/60 md:p-10">
                <div className="flex items-start justify-between gap-6">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 text-accent"
                  >
                    <path d={iconPaths[index]} />
                  </svg>
                  <span className="label border border-[var(--color-line)] px-3 py-1.5 text-offwhite/70">
                    {topic.status}
                  </span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold text-offwhite transition-colors group-hover:text-accent">
                  {topic.title}
                </h3>
                <p className="mt-4 leading-relaxed text-muted">{topic.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
