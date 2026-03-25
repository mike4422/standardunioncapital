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
      bgImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1920&auto=format&fit=crop", // two professionals in office suits
      overlay: "bg-black/35",
    },
    {
      id: 1,
      headline: "Grow your savings, automatically.",
      sub: "High‑yield savings with smart insights to help your money work 24/7.",
      ctaText: "Start Saving",
      ctaTo: "/signup",
      bgImage: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?q=80&w=1920&auto=format&fit=crop", // team of bankers collaborating
      overlay: "bg-black/40",
    },
    {
        id: 2,
        headline: "Send money in seconds.",
        sub: "Fast, reliable transfers—local and international—with bank-grade security.",
        ctaText: "Open Account",
        ctaTo: "/signup",
        bgImage: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1920&auto=format&fit=crop", // bank technology image (digital/fintech feel)
        overlay: "bg-black/30",
        },

  ], []);

  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goto = (i) => setIndex(i % slides.length);

  // Auto-advance (no pause on hover)
  useEffect(() => {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const id = setInterval(next, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <section
      className="relative h-[70vh] min-h-[460px] w-full select-none overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Promoted banking features"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); }}
      onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchStartX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 40) { dx > 0 ? prev() : next(); }
        touchStartX.current = null;
      }}
    >
      {/* Sliding track */}
      <div className="absolute inset-0 flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${index * 100}%)`, willChange: 'transform' 
        }}>
        {slides.map((s, i) => (
          <div key={s.id} className="relative shrink-0 grow-0 basis-full h-full">
            <div
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
            style={{
                backgroundImage: `url(${s.bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
            />

            <div className={`absolute inset-0 ${s.overlay}`} />
            <div className="relative h-full max-w-6xl mx-auto px-4 flex items-center justify-center text-center">
            <div className="text-white max-w-3xl">
                <h1
                key={s.headline}
                className="text-4xl md:text-5xl font-bold leading-tight drop-shadow-sm opacity-0 translate-y-3 transition-all duration-700 delay-200 ease-out"
                style={{ opacity: i === index ? 1 : 0, transform: i === index ? 'translateY(0)' : 'translateY(12px)' }}
                >
                {s.headline}
                </h1>
                <p
                key={s.sub}
                className="mt-4 text-lg md:text-xl text-white/90 opacity-0 translate-y-3 transition-all duration-700 delay-500 ease-out"
                style={{ opacity: i === index ? 1 : 0, transform: i === index ? 'translateY(0)' : 'translateY(12px)' }}
                >
                {s.sub}
                </p>
                <div
                className="mt-6 flex flex-wrap gap-3 justify-center opacity-0 transition-opacity duration-700 delay-700"
                style={{ opacity: i === index ? 1 : 0 }}
                >
                <Link to={s.ctaTo} className="inline-flex items-center justify-center rounded-2xl px-5 py-3 bg-white text-dark font-medium shadow hover:shadow-lg transition">
                    {s.ctaText}
                </Link>
               <Link to="/login" className="inline-flex items-center justify-center rounded-2xl px-5 py-3 border border-white/70 text-white hover:bg-white/10 transition">
                   ONLINE BANKING
                </Link>
                </div>
            </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button aria-label="Previous slide" onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M15.75 19.5L8.25 12l7.5-7.5"/></svg>
      </button>
      <button aria-label="Next slide" onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M8.25 4.5L15.75 12l-7.5 7.5"/></svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goto(i)}
            className={`h-2.5 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'}`}
          />
        ))}
      </div>
    </section>
  );
}