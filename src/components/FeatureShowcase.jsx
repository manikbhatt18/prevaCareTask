



import { useEffect, useMemo, useRef, useState } from "react";
import { FEATURES } from "../data/features";
import clsx from "clsx";

export default function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const isClickingRef = useRef(false); // prevent lag during button clicks
  const n = FEATURES.length;

  // Scroll to a specific feature index
  const scrollToFeature = (index) => {
    const el = sectionRef.current;
    if (!el) return;

    const vh = window.innerHeight;
    const totalScrollable = el.getBoundingClientRect().height - vh;
    const step = totalScrollable / (n - 1);

    const sectionTop = window.scrollY + el.getBoundingClientRect().top;
    const target = sectionTop + step * index;

    isClickingRef.current = true; //block scroll handler
    window.scrollTo({
      top: target,
      behavior: "smooth",
    });

    // release after animation
    setTimeout(() => {
      isClickingRef.current = false;
    }, 600);
  };

  // Arrow handlers
  const prev = () => {
    const newIndex = Math.max(0, active - 1);
    setActive(newIndex);
    scrollToFeature(newIndex);
  };
  const next = () => {
    const newIndex = Math.min(n - 1, active + 1);
    setActive(newIndex);
    scrollToFeature(newIndex);
  };

  // Sticky + auto-advance on scroll
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      if (isClickingRef.current) return; //ignore programmatic scroll

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      const inSticky = rect.top <= 0 && rect.bottom - vh >= 0;

      if (inSticky) {
        const totalScrollable = rect.height - vh;
        const scrolledInside = -rect.top;
        const step = totalScrollable / (n - 1);

        const idx = Math.min(
          n - 1,
          Math.max(0, Math.round(scrolledInside / step))
        );
        setActive(idx);
      } else if (rect.top > 0) {
        setActive(0);
      } else {
        setActive(n - 1);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [n]);

  const feature = useMemo(() => FEATURES[active], [active]);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${n * 100}vh` }}
    >
      {/* Sticky container */}
      <div className="sticky top-0 min-h-screen">
        <div className="mx-auto max-w-6xl px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-20 items-center h-full">
          {/* LEFT: heading + bullets + arrows */}
          <div aria-live="polite">
            <p className="text-sky-600 font-semibold mb-2">{feature.tag}</p>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              {feature.title}
            </h2>
            <ul className="list-disc ml-5 space-y-2 text-slate-700 max-w-md">
              {feature.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>

            <div className="flex items-center gap-6 mt-8">
              <button
                onClick={prev}
                aria-label="Previous feature"
                className="p-3 rounded-full ring-1 ring-slate-300"
              >
                ←
              </button>
              <div className="h-8 w-1 bg-sky-500 rounded" />
              <button
                onClick={next}
                aria-label="Next feature"
                className="p-3 rounded-full ring-1 ring-slate-300"
              >
                →
              </button>
            </div>
          </div>

          {/* CENTER: phone */}
          <div className="flex justify-center">
            <div className="relative w-[280px] md:w-[340px] aspect-[9/19] rounded-[36px] ring-1 ring-black/10 overflow-hidden shadow-2xl">
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.parentElement.style.background =
                    "linear-gradient(135deg,#ff1461,#ff6a00,#7a5cff,#00c3ff)";
                }}
              />
              <div className="absolute top-0 left-1/2 -translate-x-1/2 mt-2 h-6 w-36 rounded-b-2xl bg-black/70" />
            </div>
          </div>

          {/* RIGHT: feature list */}
          <div className="space-y-6">
            <p className="font-semibold text-slate-900 mb-2">Feature Showcase</p>
            {FEATURES.map((f, i) => (
              <button
                key={f.id}
                onClick={() => {
                  setActive(i);
                  scrollToFeature(i);
                }}
                className={clsx(
                  "group flex items-center gap-4 w-full text-left py-2 pr-2",
                  "focus:outline-none"
                )}
              >
                <span
                  className={clsx(
                    "h-10 w-1 rounded",
                    i === active
                      ? "bg-sky-500"
                      : "bg-transparent group-hover:bg-slate-200"
                  )}
                />
                <span
                  className={clsx(
                    i === active
                      ? "font-semibold text-slate-900"
                      : "text-slate-500"
                  )}
                >
                  Feature {i + 1}:{" "}
                  {i === active ? <strong>{feature.title}</strong> : f.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
