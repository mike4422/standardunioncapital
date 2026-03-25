import React from 'react';

/**
 * CreditDebitCardSection.jsx
 * Default export: React component that renders a two-column section for Credit & Debit cards.
 * - Left column: large image
 * - Right column: heading, description, feature list, CTA button "Apply Now"
 *
 * Props:
 *  - imageUrl (string) optional: URL for the left image. Defaults to a high-res Unsplash image.
 *  - imageAlt (string) optional: alt text for the image
 *  - onApply (function) optional: click handler for the Apply Now button
 *
 * Usage:
 *  <CreditDebitCardSection
 *    imageUrl="https://images.unsplash.com/photo-1542228262-8d2b3d6e0f3f"
 *    imageAlt="Bank card and happy customer"
 *    onApply={() => console.log('apply clicked')}
 *  />
 */

export default function CreditDebitCardSection({
  imageUrl = 'public/credit_card2.avif',
  imageAlt = 'Person holding a card next to a laptop',
  onApply = undefined,
}) {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* Left column - Image */}
          <div className="w-full h-72 sm:h-96 lg:h-[520px] rounded-2xl overflow-hidden shadow-lg">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="w-full h-full object-cover object-center transform transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
          </div>

          {/* Right column - Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#005F9E]">Credit & Debit Cards</h2>
              <p className="mt-3 text-gray-600 max-w-prose">
                Enjoy seamless spending, secure payments and world-class rewards with Standard Union Capital cards. Whether you're
                paying at home or travelling abroad, our cards give you flexibility, control and peace of mind.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <li className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#E8F3FB] text-[#005F9E] font-semibold">✓</span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Contactless & chip-enabled</p>
                  <p className="text-sm text-gray-500">Fast, secure tap-and-go payments.</p>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#E8F3FB] text-[#005F9E] font-semibold">✓</span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Real-time transaction alerts</p>
                  <p className="text-sm text-gray-500">Stay informed with instant SMS & app notifications.</p>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#E8F3FB] text-[#005F9E] font-semibold">✓</span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Competitive interest & low fees</p>
                  <p className="text-sm text-gray-500">Transparent pricing with no hidden surprises.</p>
                </div>
              </li>

              <li className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <span className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-[#E8F3FB] text-[#005F9E] font-semibold">✓</span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">Rewards & cashback</p>
                  <p className="text-sm text-gray-500">Earn points on everyday purchases.</p>
                </div>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={onApply}
                className="inline-flex items-center justify-center rounded-2xl px-6 py-3 bg-[#005F9E] text-white font-semibold shadow-md hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-[#005F9E]/20"
                aria-label="Apply for credit or debit card"
              >
                Apply Now
              </button>
            </div>

            <p className="text-xs text-gray-400">*Terms and conditions apply. Eligibility criteria and fees available on request.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
