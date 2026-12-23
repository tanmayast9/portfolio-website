import { motion } from "framer-motion";
import { personal } from "../data/content";
import HeroVisual from "./HeroVisual";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 md:pt-28"
    >
      {/* Subtle animated background — no box around portrait */}
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
        <HeroVisual />
      </div>

      <div
        className="pointer-events-none absolute inset-y-0 right-0 h-full w-[78%] opacity-30 sm:w-[65%] md:w-[52%] md:opacity-70"
        aria-hidden="true"
      >
        <img
          src="/images/hero-portrait.png"
          alt=""
          className="h-full w-full object-cover object-[64%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/25" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center px-6 md:px-10">
        {/* Text */}
        <div className="flex flex-col justify-center">
          <Reveal>
            <p className="label mb-6 text-accent">{personal.role}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="whitespace-nowrap font-display text-[clamp(2.75rem,8vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-offwhite">
              {personal.name}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 font-display text-xl text-offwhite/80 md:text-2xl">
              {personal.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              {personal.intro}
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Areas of interest">
              {["Product", "Technology", "AI/ML", "Design"].map((label) => (
                <li
                  key={label}
                  className="label border border-[var(--color-line)] px-3 py-1.5 text-offwhite/70"
                >
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 border border-offwhite/20 bg-offwhite px-6 py-3 text-sm font-medium tracking-wide text-charcoal transition-colors hover:bg-accent hover:text-offwhite"
              >
                Explore My Work
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-offwhite/20 px-6 py-3 text-sm font-medium tracking-wide text-offwhite transition-colors hover:border-accent hover:text-accent"
              >
                Let's Connect
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.5}>
            <p className="label mt-12 text-muted">{personal.location}</p>
          </Reveal>
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        aria-hidden="true"
      >
        <div className="label flex flex-col items-center gap-2">
          <span>Scroll</span>
          <span className="h-8 w-px bg-muted" />
        </div>
      </motion.div>
    </section>
  );
}
