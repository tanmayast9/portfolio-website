import { contact, personal } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex items-center gap-5">
          <a
            href="#home"
            className="font-display text-sm font-semibold tracking-wide text-offwhite transition-colors hover:text-accent"
            aria-label="Back to homepage"
          >
            TT
          </a>
          <p className="label text-muted">{contact.footer}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="label text-muted transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="label text-muted transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href="#home"
            className="label text-muted transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
