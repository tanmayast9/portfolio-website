import { useEffect, useRef } from "react";

export default function GalleryLightbox({ image, onClose, onPrevious, onNext }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrevious();
      if (event.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onPrevious, onNext]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.caption}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 p-4 md:p-10"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 border border-[var(--color-line)] px-4 py-2 text-sm text-offwhite hover:border-accent hover:text-accent"
      >
        Close
      </button>
      <button
        type="button"
        onClick={onPrevious}
        aria-label="Previous image"
        className="absolute left-4 top-1/2 border border-[var(--color-line)] px-3 py-5 text-offwhite hover:border-accent md:left-8"
      >
        ←
      </button>
      <figure className="max-h-[85vh] max-w-6xl">
        <img
          src={image.src}
          alt={image.alt}
          className="max-h-[78vh] max-w-full object-contain"
        />
        <figcaption className="mt-4 text-center text-sm text-muted">
          {image.caption}
        </figcaption>
      </figure>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next image"
        className="absolute right-4 top-1/2 border border-[var(--color-line)] px-3 py-5 text-offwhite hover:border-accent md:right-8"
      >
        →
      </button>
    </div>
  );
}
