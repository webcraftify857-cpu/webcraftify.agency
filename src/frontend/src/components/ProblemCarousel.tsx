import { useRef, useState } from "react";

const slides = [
  {
    label: "Website Problem",
    title: "Your website looks great…",
    body: "But it doesn't convert visitors into clients. There's no clear path from attention to action. Visitors arrive, look around, and leave — without booking.",
    image: "https://picsum.photos/seed/website99/1200/700",
  },
  {
    label: "Funnel Problem",
    title: "Your funnel leaks.",
    body: "Leads come in but disappear before they book. There's no system guiding them to say yes. Interest fades because there's nothing to keep them moving forward.",
    image: "https://picsum.photos/seed/funnel88/1200/700",
  },
  {
    label: "Content Problem",
    title: "Your content gets views…",
    body: "But not clients. It educates without persuading. It attracts without converting. Great content alone isn't a system — and a system is what closes clients.",
    image: "https://picsum.photos/seed/content77/1200/700",
  },
];

export default function ProblemCarousel() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goTo = (idx: number) => setCurrent(idx);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    touchStartX.current = null;
  };

  const slide = slides[current];

  return (
    <section
      id="problem"
      className="py-24 md:py-36 px-6 bg-[#0A0A0A] relative overflow-hidden"
      data-ocid="problem.section"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-[#00F0FF] text-sm font-semibold tracking-widest uppercase mb-4 reveal-on-scroll text-center">
          The Root Cause
        </p>
        <h2 className="text-3xl md:text-5xl font-black mb-16 reveal-on-scroll text-center">
          Three problems killing your conversions
        </h2>

        <div
          className="relative rounded-2xl overflow-hidden border border-white/10"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          data-ocid="problem.card"
        >
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-700"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/80 to-[#0A0A0A]/40" />

          <div className="relative z-10 p-8 md:p-14 min-h-[380px] flex flex-col justify-end">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00F0FF]/15 border border-[#00F0FF]/30 text-[#00F0FF] text-xs font-semibold tracking-wide uppercase mb-4 w-fit">
              {slide.label}
            </div>
            <h3 className="text-2xl md:text-4xl font-black mb-4 max-w-lg">
              {slide.title}
            </h3>
            <p className="text-white/70 text-base md:text-lg max-w-lg leading-relaxed">
              {slide.body}
            </p>
          </div>

          {/* Desktop arrows */}
          <button
            type="button"
            onClick={prev}
            data-ocid="problem.prev_button"
            aria-label="Previous slide"
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 items-center justify-center hover:bg-[#00F0FF]/20 hover:border-[#00F0FF]/40 transition-all duration-200"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            data-ocid="problem.next_button"
            aria-label="Next slide"
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 items-center justify-center hover:bg-[#00F0FF]/20 hover:border-[#00F0FF]/40 transition-all duration-200"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Dot navigation */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {slides.map((slide, i) => (
            <button
              key={slide.label}
              type="button"
              onClick={() => goTo(i)}
              data-ocid={`problem.dot.${i + 1}`}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-8 h-2.5 bg-[#00F0FF] shadow-glow-cyan-sm"
                  : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        {/* Mobile swipe hint */}
        <p className="md:hidden text-center text-white/30 text-xs mt-4">
          Swipe to navigate
        </p>
      </div>
    </section>
  );
}
