// client/src/pages/HomeLoan.jsx
import React from 'react';
import { Home, DollarSign, TrendingUp, ShieldCheck, Calendar, ArrowRight, Award } from 'lucide-react';

export default function HomeLoan() {
  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              RATES AS LOW AS 5.49% APR
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Your dream home is closer than you think
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Competitive mortgage rates, fast approvals, and personalized guidance from the team at Standard Union Capital.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Get Pre-Approved — Free
              </a>
              <a
                href="#rates"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                See current rates
              </a>
            </div>

            {/* Trust bar */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-white text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                FDIC Backed
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                5.49% APR
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Fast closing in 14 days
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN PRODUCTS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Home Loan Solutions for Every Stage</h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              Whether you’re buying your first home, refinancing, or investing in property — we have the right loan for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Mortgage */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Home className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Purchase Mortgage</h3>
              <p className="text-primary font-medium text-lg mt-1">Starting at 5.49% APR</p>
              <p className="mt-4 text-dark/70">
                Buy your dream home with competitive fixed or adjustable rates and flexible down payment options.
              </p>
              <a href="/signup" className="mt-8 flex items-center gap-2 text-primary font-medium">
                Apply for Mortgage <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Refinance */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Refinance</h3>
              <p className="text-primary font-medium text-lg mt-1">Lower your rate today</p>
              <p className="mt-4 text-dark/70">
                Save hundreds every month by refinancing your existing mortgage at today’s lower rates.
              </p>
              <a href="/signup" className="mt-8 flex items-center gap-2 text-primary font-medium">
                Refinance Now <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Home Equity */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Home Equity Line</h3>
              <p className="text-primary font-medium text-lg mt-1">HELOC from 6.99% APR</p>
              <p className="mt-4 text-dark/70">
                Tap into your home’s equity for renovations, debt consolidation, or major expenses.
              </p>
              <a href="/signup" className="mt-8 flex items-center gap-2 text-primary font-medium">
                Apply for HELOC <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Construction */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Construction Loan</h3>
              <p className="text-primary font-medium text-lg mt-1">Build your future</p>
              <p className="mt-4 text-dark/70">
                Finance the construction of your custom home with one-time close or draw-period options.
              </p>
              <a href="/signup" className="mt-8 flex items-center gap-2 text-primary font-medium">
                Start Building <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CURRENT RATES */}
      <section id="rates" className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Today’s Competitive Rates</h2>
          </div>

          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-8 py-6 font-semibold">Loan Type</th>
                  <th className="px-8 py-6 font-semibold text-center">Interest Rate (APR)</th>
                  <th className="px-8 py-6 font-semibold text-center">Term</th>
                  <th className="px-8 py-6 font-semibold text-center">Monthly Payment*</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">30-Year Fixed Mortgage</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">5.49%</td>
                  <td className="px-8 py-6 text-center">30 years</td>
                  <td className="px-8 py-6 text-center">$1,427 (per $300k)</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">15-Year Fixed Mortgage</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">4.99%</td>
                  <td className="px-8 py-6 text-center">15 years</td>
                  <td className="px-8 py-6 text-center">$2,378 (per $300k)</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">HELOC (Variable)</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">6.99%</td>
                  <td className="px-8 py-6 text-center">10-year draw</td>
                  <td className="px-8 py-6 text-center">Interest only</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center text-xs text-dark/50 mt-6">
            *Example payments based on $300,000 loan amount. Rates as of March 2026 and subject to change. Credit and income requirements apply.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark">Why homeowners trust us with their biggest investment</h2>
              <div className="mt-8 space-y-8">
                {[
                  { icon: <ShieldCheck className="w-6 h-6" />, title: "Fast Approval", desc: "Get pre-approved in minutes, not weeks" },
                  { icon: <DollarSign className="w-6 h-6" />, title: "No Hidden Fees", desc: "Transparent pricing from start to close" },
                  { icon: <TrendingUp className="w-6 h-6" />, title: "Dedicated Loan Officer", desc: "Personal support throughout the entire process" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark">{item.title}</h4>
                      <p className="text-dark/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1582407948752-8b6f2c3f3e6f?q=80&w=1200&auto=format&fit=crop"
                alt="Happy family in front of new home with mortgage approval"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to own your dream home?</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Get pre-approved in under 5 minutes. No impact to your credit score.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
          >
            Get Pre-Approved Today
          </a>
        </div>
      </section>
    </div>
  );
}