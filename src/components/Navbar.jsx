import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/content";

/**
 * Minimal fixed navigation with smooth scroll links.
 * On mobile, links collapse into a simple toggle menu.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const moreLinks = [
    { label: "UI/UX Designs", href: "#uiux" },
    { label: "Gallery", href: "#gallery" },
    { label: "Currently Exploring", href: "#exploring" },
    { label: "Skills", href: "#skills" },
  ];
  const mobileLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "UI/UX Designs", href: "#uiux" },
    { label: "Experience", href: "#experience" },
    { label: "Gallery", href: "#gallery" },
    { label: "Currently Exploring", href: "#exploring" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-charcoal/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="font-display text-sm font-semibold tracking-wide text-offwhite transition-colors hover:text-accent"
        >
          TT
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.slice(0, 4).map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="label text-[0.65rem] text-muted transition-colors hover:text-offwhite"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="relative">
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-controls="desktop-more-menu"
              onClick={() => setMoreOpen((current) => !current)}
              className="label text-[0.65rem] text-muted transition-colors hover:text-offwhite"
            >
              More
            </button>
            <AnimatePresence>
              {moreOpen && (
                <motion.ul
                  id="desktop-more-menu"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-8 w-52 border border-[var(--color-line)] bg-charcoal p-2"
                >
                  {moreLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setMoreOpen(false)}
                        className="block px-3 py-2.5 text-sm text-muted transition-colors hover:text-accent"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
          <li>
            <a
              href="#contact"
              className="label text-[0.65rem] text-muted transition-colors hover:text-offwhite"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          className="label flex flex-col gap-1.5 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span
            className={`block h-px w-6 bg-offwhite transition-transform ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-offwhite transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-px w-6 bg-offwhite transition-transform ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[var(--color-line)] bg-charcoal md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {mobileLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    className="block py-3 font-display text-lg text-offwhite"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
