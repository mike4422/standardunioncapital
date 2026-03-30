// client/src/components/HeroSlider.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

const SLIDE_INTERVAL_MS = 6000;

export default function HeroSlider() {
  const slides = useMemo(() => [
    {
      id: 0,
      headline: "Banking that builds trust.",
      sub: "Secure accounts, instant transfers, and transparent fees—engineered for peace of mind.",
      ctaText: "Open Account",
      ctaTo: "/signup",
      bgImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1920&auto=format&fit=crop",
      overlay: "from-black/60 via-black/30 to-transparent",
    },
    {
      id: 1,
      headline: "Grow your savings, automatically.",
      sub: "High-yield savings with smart insights to help your money work 24/7.",
      ctaText: "Start Saving",
      ctaTo: "/signup",
      bgImage: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?q=80&w=1920&auto=format&fit=crop",
      overlay: "from-black/60 via-black/35 to-transparent",
    },
    {
      id: 2,
      headline: "Send money in seconds.",
      sub: "Fast, reliable transfers—local and international—with bank-grade security.",
      ctaText: "Open Account",
      ctaTo: "/signup",
      bgImage: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1920&auto=format&fit=crop",
      overlay: "from-black/55 via-black/30 to-transparent",
    },
  ], []);

  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goto = (i) => setIndex(i % slides.length);

  // Auto-advance
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const id = setInterval(next, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative h-[70vh] min-h-[520px] w-full select-none overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Promoted banking features"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
      }}
      onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchStartX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 40) dx > 0 ? prev() : next();
        touchStartX.current = null;
      }}
    >
      {/* Sliding track */}
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div key={s.id} className="relative shrink-0 grow-0 basis-full h-full">
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
              style={{
                backgroundImage: `url(${s.bgImage})`,
                transform: i === index ? 'scale(1.03)' : 'scale(1)',
              }}
            />

            {/* Modern gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${s.overlay}`} />

            {/* Content */}
            <div className="relative h-full max-w-6xl mx-auto px-4 flex items-center justify-center text-center">
              <div className="text-white max-w-3xl">
                <h1
                  className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-[-1px] drop-shadow-md transition-all duration-700 ease-out"
                  style={{
                    opacity: i === index ? 1 : 0,
                    transform: i === index ? 'translateY(0)' : 'translateY(30px)',
                  }}
                >
                  {s.headline}
                </h1>

                <p
                  className="mt-6 text-xl md:text-2xl text-white/90 max-w-lg mx-auto transition-all duration-700 delay-200 ease-out"
                  style={{
                    opacity: i === index ? 1 : 0,
                    transform: i === index ? 'translateY(0)' : 'translateY(30px)',
                  }}
                >
                  {s.sub}
                </p>

                <div
                  className="mt-10 flex flex-wrap gap-4 justify-center transition-all duration-700 delay-400"
                  style={{
                    opacity: i === index ? 1 : 0,
                    transform: i === index ? 'translateY(0)' : 'translateY(30px)',
                  }}
                >
                  <Link
                    to={s.ctaTo}
                    className="btn-primary px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all"
                  >
                    {s.ctaText}
                  </Link>

                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center rounded-2xl px-8 py-4 border border-white/70 text-white font-medium hover:bg-white/10 hover:border-white transition-all"
                  >
                    ONLINE BANKING
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls - Modern style */}
      <button
        aria-label="Previous slide"
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-2xl bg-white/90 hover:bg-white shadow-xl flex items-center justify-center transition-all hover:scale-105"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
          <path d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <button
        aria-label="Next slide"
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-2xl bg-white/90 hover:bg-white shadow-xl flex items-center justify-center transition-all hover:scale-105"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
          <path d="M8.25 4.5L15.75 12l-7.5 7.5" />
        </svg>
      </button>

      {/* Dots - Modern thin style */}
      <div className="absolute bottom-8 left-0 right-0 flex items-center justify-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goto(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? 'w-8 bg-white shadow-md'
                : 'w-2.5 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
};