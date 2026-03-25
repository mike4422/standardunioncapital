import React from 'react';

/**
 * JoinUsSection.jsx
 * Full-width hero-style section with a credit-card background image, overlay, headline, and CTA button.
 * - Background image covers full width and height of the section
 * - Semi-transparent overlay to ensure text contrast
 * - Headline: "Join us in embracing the future"
 * - CTA: "Open Account"
 *
 * Props:
 *  - bgImage (string) optional: URL for the background image
 *  - onOpen (function) optional: click handler for the Open Account button
 */

export default function JoinUsSection({
  bgImage = 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=2000&q=80',
  onOpen = undefined,
}) {
  return (
    <section
      className="w-full bg-cover bg-center relative"
      style={{ backgroundImage: `url(${bgImage})` }}
      aria-label="Join us - Open an account"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#002f4b]/80 via-[#005F9E]/60 to-[#002f4b]/80" />

      <div className="relative container mx-auto px-6 py-20 lg:py-32">
        <div className="max-w-3xl text-center mx-auto text-white">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">Join us in embracing the future</h2>
          <p className="mt-4 text-lg sm:text-xl text-white/90">Open an account with Standard Union Capital and enjoy secure, modern banking built for what comes next.</p>

          <div className="mt-8">
            <button
              onClick={onOpen}
              className="inline-flex items-center justify-center rounded-full bg-white text-[#005F9E] font-semibold px-7 py-3 shadow-lg hover:brightness-95 focus:outline-none focus:ring-4 focus:ring-white/20"
            >
              Open Account
            </button>
          </div>
        </div>
      </div>

      {/* Decorative bottom wave to separate from next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden leading-none" style={{height: '60px'}}>
        <svg className="relative block w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1200 120">
          <path d="M0,0 C300,100 900,0 1200,100 L1200,120 L0,120 Z" fill="#ffffff" opacity="0.9" />
        </svg>
      </div>
    </section>
  );
}
