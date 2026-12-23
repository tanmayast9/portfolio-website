import { useState } from "react";
import { gallery } from "../data/content";
import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";
import GalleryLightbox from "./GalleryLightbox";
import CircularCarousel from "./CircularCarousel";

const categories = [
  "All",
  "Hackathons",
  "Leadership",
  "Campus Life",
  "Achievements",
  "Behind the Scenes",
];

export default function Gallery() {
  const [category, setCategory] = useState("All");
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const filtered =
    category === "All"
      ? gallery
      : gallery.filter((image) => image.category === category);

  const activeImage =
    activeImageIndex === null ? null : filtered[activeImageIndex];
  const carouselItems = filtered.map((image) => ({
    src: image.src,
    alt: image.alt,
    title: image.caption,
    subtitle: image.category,
  }));

  const previousImage = () => {
    if (!filtered.length) return;
    setActiveImageIndex((current) =>
      current === null ? 0 : (current - 1 + filtered.length) % filtered.length,
    );
  };

  const nextImage = () => {
    if (!filtered.length) return;
    setActiveImageIndex((current) =>
      current === null ? 0 : (current + 1) % filtered.length,
    );
  };

  return (
    <section id="gallery" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionLabel index="05" title="MOMENTS" />
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-offwhite">
            Fragments of the journey.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            People, projects and moments that make the journey memorable.
          </p>
        </Reveal>

        {gallery.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2" aria-label="Gallery filters">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setCategory(item);
                  setActiveImageIndex(null);
                }}
                aria-pressed={category === item}
                className={`border px-4 py-2 text-sm transition-colors ${
                  category === item
                    ? "border-accent bg-accent text-offwhite"
                    : "border-[var(--color-line)] text-muted hover:border-accent hover:text-accent"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <Reveal delay={0.2}>
            <div className="mt-12 border border-[var(--color-line)] px-6 py-16 text-center">
              <p className="font-display text-xl text-offwhite">
                Personal photographs coming soon.
              </p>
              <p className="mt-3 text-sm text-muted">
                Add images to <span className="text-offwhite/70">public/images/gallery/</span> and entries to the gallery data array.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="mt-12 h-[420px] border border-[var(--color-line)] md:h-[560px]">
            <CircularCarousel
              key={category}
              items={carouselItems}
              preset="cylinder"
              intro="rise"
              cardWidth={170}
              aspectRatio={0.78}
              gap={18}
              speed={10}
              autoplay="drift"
              direction="left"
              draggable
              snap
              pauseOnHover
              focusOnClick
              captions
              fadeColor="#0a0a0b"
              cornerRadius={8}
              onItemClick={(_, index) => setActiveImageIndex(index)}
              style={{ color: "var(--color-offwhite)" }}
            />
          </div>
        )}

        <GalleryLightbox
          image={activeImage}
          onClose={() => setActiveImageIndex(null)}
          onPrevious={previousImage}
          onNext={nextImage}
        />
      </div>
    </section>
  );
}
