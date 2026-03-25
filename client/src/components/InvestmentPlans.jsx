// client/src/components/InvestmentPlans.jsx
import React from "react";

export default function InvestmentPlans() {
  const plans = [
    {
      key: "retirement",
      title: "Retirement Savings",
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 8v8a6 6 0 0012 0V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="14" r="2" fill="currentColor" />
        </svg>
      ),
      desc:
        "A disciplined plan to secure income for your retirement. Choose tenor and contribution frequency; benefit from tax-efficient options and steady growth.",
    },
    {
      key: "future",
      title: "Future Savings",
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 3v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M5 7h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7 21h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 11v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M15 11v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      desc:
        "Flexible savings for medium-term goals—education, a house deposit, or big-ticket purchases. Auto-sweep and goal trackers help you stay on target.",
    },
    {
      key: "shares",
      title: "Bank Shares",
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M7 17V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M12 17V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M17 17v-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
      desc:
        "Access curated bank equity opportunities and long-term growth vehicles. Investment guidance and risk profiles available for every plan.",
    },
  ];

  return (
    <section className="bg-light">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* Left column: tall image */}
          <div className="w-full">
            <div className="rounded-3xl overflow-hidden shadow-lg h-[520px] md:h-[680px]">
              <img
                src="/public/investment-suit.jpeg"
                alt="Businessman in a suit"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right column: content */}
          <div className="w-full flex flex-col justify-center">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-primary uppercase">Investment plans</p>
              <h3 className="mt-3 text-2xl md:text-3xl font-extrabold text-dark">
                Investment options to grow your wealth
              </h3>
              <p className="mt-4 text-dark/70">
                Select a plan that matches your goals and risk appetite. Our advisors and digital tools make investing simple, transparent, and secure.
              </p>

              {/* Plans list */}
              <div className="mt-8 space-y-6">
                {plans.map((p) => (
                  <div key={p.key} className="flex gap-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-white border flex items-center justify-center text-primary shadow-sm">
                      {p.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-dark">{p.title}</h4>
                      <p className="mt-2 text-sm text-dark/70">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Call to action */}
              <div className="mt-8">
                <a
                  href="/signup"
                  className="inline-flex items-center gap-2 btn-primary"
                >
                  Get Started
                </a>
                <a
                  href="/contact"
                  className="ml-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-white/50 transition"
                >
                  Talk to an advisor
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
