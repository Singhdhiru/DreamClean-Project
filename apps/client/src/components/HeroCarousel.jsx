import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import heroBanner from "../assets/images/hero-banner.webp";
import { useServices } from "../hooks/useSiteContent.js";

const AUTOPLAY_MS = 5000;
const SWIPE_THRESHOLD_PX = 40;

// First slide is the main banner; the rest reuse the service photos, so the
// browser downloads each image only once for the hero and the services grid.
const BANNER_SLIDE = {
  key: "banner",
  image: heroBanner,
  width: 1200,
  height: 800,
  alt: "Professional housekeeping team in uniform with cleaning equipment",
  title: "Professional Housekeeping",
  subtitle: "Trained & Certified Staff",
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function HeroCarousel() {
  // Services come from the admin panel, so the slides can change after load.
  const services = useServices();
  const slides = useMemo(
    () => [
      BANNER_SLIDE,
      ...services
        .filter((service) => service.image)
        .map((service) => ({
          key: String(service.id),
          image: service.image,
          width: 800,
          height: 600,
          alt: service.imageAlt,
          title: service.title,
          subtitle: service.tagline,
        })),
    ],
    [services]
  );
  const count = slides.length;
  const [selected, setSelected] = useState(0);
  // Stay in range if the list of slides gets shorter.
  const active = selected < count ? selected : 0;
  // Autoplay starts off for people who ask their system for reduced motion.
  const [playing, setPlaying] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  // Only mount the images of slides that are shown or come next, so the
  // first page load fetches two photos instead of all of them.
  const [mounted, setMounted] = useState(() => new Set([0, 1]));
  const touchStartX = useRef(null);

  const goTo = useCallback(
    (index) => {
      const next = (index + count) % count;
      const after = (next + 1) % count;
      setSelected(next);
      setMounted((prev) =>
        prev.has(next) && prev.has(after)
          ? prev
          : new Set([...prev, next, after])
      );
    },
    [count]
  );

  const running = playing && !hovered && !keyboardFocused;

  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => goTo(active + 1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [active, running, goTo]);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX) {
      goTo(active + (deltaX < 0 ? 1 : -1));
    }
  };

  // Pause while a keyboard user is inside the carousel (not after a mouse
  // click, which would otherwise leave it paused until focus moves away).
  const handleFocus = (event) => {
    if (event.target.matches?.(":focus-visible")) setKeyboardFocused(true);
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setKeyboardFocused(false);
    }
  };

  const arrowClass =
    "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-gray-800 shadow-md transition-opacity duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Our services"
      className="group relative overflow-hidden rounded-xl border-2 shadow-2xl sm:rounded-2xl sm:border-4"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="relative aspect-[3/2] w-full bg-gray-200 dark:bg-gray-700"
        aria-live={playing ? "off" : "polite"}
      >
        {slides.map((slide, index) => {
          const isActive = index === active;
          return (
            <div
              key={slide.key}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                isActive ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {mounted.has(index) && (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  decoding="async"
                  fetchPriority={index === 0 ? "high" : "low"}
                  draggable={false}
                  className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-linear motion-reduce:transition-none ${
                    isActive ? "scale-105 motion-reduce:scale-100" : "scale-100"
                  }`}
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pt-16 pb-11 sm:px-6 sm:pt-20 sm:pb-14">
                <h3 className="mb-1 text-base font-semibold text-white sm:mb-2 sm:text-lg">
                  {slide.title}
                </h3>
                <p className="text-xs text-white/90 sm:text-sm">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => goTo(active - 1)}
        aria-label="Previous slide"
        className={`${arrowClass} left-3`}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => goTo(active + 1)}
        aria-label="Next slide"
        className={`${arrowClass} right-3`}
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      <div className="absolute bottom-3 left-3 flex items-center sm:bottom-4 sm:left-5">
        {slides.map((slide, index) => (
          <button
            key={slide.key}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show slide ${index + 1}: ${slide.title}`}
            aria-current={index === active ? "true" : undefined}
            className="group/dot flex h-6 min-w-6 items-center justify-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-white"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                index === active
                  ? "w-6 bg-white"
                  : "w-1.5 bg-white/55 group-hover/dot:bg-white/85"
              }`}
            />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPlaying((value) => !value)}
        aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        className="absolute right-3 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-white sm:right-5 sm:bottom-3.5"
      >
        {playing ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
