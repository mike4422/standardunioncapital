// PartnersSection.jsx (Clearbit + fallback)
import React from "react";

const defaultLogos = [
  { domain: "paypal.com", alt: "PayPal", href: "https://paypal.com" },
  { domain: "stripe.com", alt: "Stripe", href: "https://stripe.com" },
  { domain: "chime.com", alt: "Chime", href: "https://chime.com" },
  { domain: "brex.com", alt: "Brex", href: "https://brex.com" },
  { domain: "upstart.com", alt: "Upstart", href: "https://upstart.com" },
];

export default function PartnersSection({ logos = defaultLogos }) {
  // Local fallback path (place a placeholder in public/logos/placeholder.png)
  const fallback = "/logos/placeholder.png";

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Trusted by leading companies
          </h3>
          <p className="mt-2 text-gray-600">
            We partner with industry leaders to deliver secure and innovative
            financial services.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
          {logos.map((l, i) => {
            const src = l.src || `https://logo.clearbit.com/${l.domain}?size=200`;
            return (
              <a
                key={i}
                href={l.href || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex justify-center"
              >
                <img
                  src={src}
                  alt={l.alt}
                  className="h-12 object-contain grayscale hover:grayscale-0 transition"
                  onError={(e) => {
                    // fallback to local file if Clearbit or src fails
                    if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
                  }}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
