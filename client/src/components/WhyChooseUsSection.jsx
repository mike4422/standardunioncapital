import React from 'react';

/**
 * WhyChooseUsSection.jsx
 * Renders a professional "Why Choose Us" two-column section.
 * - Left: image (cover)
 * - Divider: white vertical padding (6px wide)
 * - Right: rounded container with blue background and white text, covering up to the divider
 * Both columns are equal height.
 */

export default function WhyChooseUsSection({
  imageUrl = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80',
  imageAlt = 'Professional team in a meeting',
}) {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">

          {/* Left - Image */}
          <div className="relative rounded-l-2xl overflow-hidden shadow-md h-full min-h-[420px] flex">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
          </div>

          {/* Right - Content container (full half including divider edge) */}
          <div className="relative flex items-stretch">
            {/* Divider */}
            <div className="absolute left-0 top-0 h-full w-[6px] bg-white" aria-hidden />

            {/* Content */}
            <div className="bg-[#005F9E] rounded-r-2xl p-8 lg:p-10 shadow-lg w-full flex flex-col justify-center">
              <h3 className="text-white text-2xl sm:text-3xl font-semibold">Why Choose Us</h3>
              <p className="mt-3 text-white/90 max-w-prose">At Standard Union Capital we blend modern banking technology with personalized service to help you reach your financial goals — safely and confidently.</p>

              <ul className="mt-6 space-y-4">
                <li className="flex items-start space-x-3">
                  <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/10 text-white font-semibold">✓</span>
                  <div>
                    <p className="text-white font-medium">Trusted & Regulated</p>
                    <p className="text-white/80 text-sm">Fully compliant banking services with robust security.</p>
                  </div>
                </li>

                <li className="flex items-start space-x-3">
                  <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/10 text-white font-semibold">✓</span>
                  <div>
                    <p className="text-white font-medium">Award-winning support</p>
                    <p className="text-white/80 text-sm">Dedicated support team available 24/7 for your needs.</p>
                  </div>
                </li>

                <li className="flex items-start space-x-3">
                  <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-white/10 text-white font-semibold">✓</span>
                  <div>
                    <p className="text-white font-medium">Competitive rates</p>
                    <p className="text-white/80 text-sm">Transparent fees and competitive interest across products.</p>
                  </div>
                </li>
              </ul>

              <div className="mt-6">
                <a
                  href="#contact"
                  className="inline-block rounded-full bg-white text-[#005F9E] font-semibold px-6 py-3 shadow-sm hover:brightness-95"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
