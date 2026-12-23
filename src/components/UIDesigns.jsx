import { useEffect, useState } from "react";
import { uiuxDesigns } from "../data/content";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function UIDesigns() {
  const [missingPreviews, setMissingPreviews] = useState({});

  useEffect(() => {
    uiuxDesigns.forEach(async (design) => {
      try {
        const response = await fetch(design.preview, { method: "HEAD" });
        if (!response.ok) {
          setMissingPreviews((current) => ({
            ...current,
            [design.title]: true,
          }));
        }
      } catch {
        setMissingPreviews((current) => ({
          ...current,
          [design.title]: true,
        }));
      }
    });
  }, []);

  return (
    <section id="uiux" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionLabel index="03" title="UI/UX DESIGNS" />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-offwhite">
            Exploring ideas through interfaces.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {uiuxDesigns.map((design) => (
            <Reveal key={design.title}>
              <article className="group border border-[var(--color-line)] transition-colors hover:border-accent/60">
                {missingPreviews[design.title] ? (
                  <div className="flex aspect-[16/10] items-center justify-center border-b border-[var(--color-line)] bg-charcoal-light px-6 text-center">
                    <p className="label text-muted">Design preview coming soon</p>
                  </div>
                ) : (
                  <img
                    src={design.preview}
                    alt={`${design.title} design preview`}
                    loading="lazy"
                    onError={() =>
                      setMissingPreviews((current) => ({
                        ...current,
                        [design.title]: true,
                      }))
                    }
                    className="aspect-[16/10] w-full border-b border-[var(--color-line)] object-cover"
                  />
                )}

                <div className="p-8">
                  <ul className="flex flex-wrap gap-2" aria-label="Design tools">
                    <li className="border border-[var(--color-line)] px-3 py-1.5 text-sm text-offwhite/70">
                      {design.tool}
                    </li>
                    <li className="border border-[var(--color-line)] px-3 py-1.5 text-sm text-offwhite/70">
                      UI/UX
                    </li>
                  </ul>
                  <h3 className="mt-6 font-display text-2xl font-bold text-offwhite md:text-3xl">
                    {design.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted">
                    {design.description}
                  </p>
                  <a
                    href={design.figma}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 border border-offwhite/20 px-5 py-2.5 text-sm text-offwhite transition-colors hover:border-accent hover:text-accent"
                  >
                    View Figma Design
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
