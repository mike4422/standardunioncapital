import React from 'react';

/**
 * CustomerFeedbackSection.jsx
 * Professional testimonials / customer feedback section.
 * - Responsive grid of testimonial cards (1-3 cols depending on screen)
 * - Each card: quote, avatar, name, role, and star rating
 * - Props: testimonials (array) optional
 *
 * Usage:
 * <CustomerFeedbackSection testimonials={myTestimonialsArray} />
 */

const defaultTestimonials = [
  {
    quote:
      "Standard Union Capital made opening an account effortless. Their team was attentive and my funds were accessible within 24 hours.",
    name: "Jessica Miller",
    role: "Small Business Owner",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    quote:
      "I love the mobile app — clean UI and fast transfers. Customer support is top-tier and always helpful.",
    name: "Michael Johnson",
    role: "Freelancer",
    avatar: "https://images.unsplash.com/photo-1545996124-1b2f35a1f0f2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
  },
  {
    quote:
      "Competitive rates and transparent fees. I recommend them to friends who want a modern, trustworthy bank.",
    name: "Emily Davis",
    role: "Marketing Manager",
    avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=200&q=80",
    rating: 4,
  },
];

export default function CustomerFeedbackSection({ testimonials = defaultTestimonials }) {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What our customers say</h2>
          <p className="mt-4 text-gray-600">Real feedback from clients who trust Standard Union Capital with their financial needs.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <blockquote key={idx} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
              <div className="text-gray-700 text-base leading-relaxed flex-1">“{t.quote}”</div>

              <div className="mt-6 flex items-center">
                <img src={t.avatar} alt={`${t.name} avatar`} className="h-12 w-12 rounded-full object-cover mr-4 shadow-sm" />
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>

              <div className="mt-4 flex items-center" aria-hidden>
                {/* Stars */}
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`h-5 w-5 ${i < t.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.383 2.46a1 1 0 00-.364 1.118l1.286 3.974c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.383 2.46c-.784.57-1.84-.197-1.54-1.118l1.286-3.974a1 1 0 00-.364-1.118L2.616 9.4c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.974z" />
                    </svg>
                  ))}
                </div>

                <div className="ml-3 text-xs text-gray-400">{t.rating}.0</div>
              </div>
            </blockquote>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a href="#testimonials" className="inline-block rounded-full bg-[#005F9E] text-white px-6 py-3 font-semibold shadow">Read more reviews</a>
        </div>
      </div>
    </section>
  );
}
