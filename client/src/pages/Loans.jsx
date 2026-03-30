// client/src/pages/Loans.jsx
import React from 'react';
import { DollarSign, Home, Building2, Car, TrendingUp, ShieldCheck, ArrowRight, Award } from 'lucide-react';

export default function Loans() {
  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              LOANS AS LOW AS 5.49% APR
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Loans that fit your life
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Fast approvals. Competitive rates. Flexible terms — whether you’re buying a home, growing your business, or funding your next big move.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Apply Now — Free
              </a>
              <a
                href="#loan-types"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                See all loan types
              </a>
            </div>

            {/* Trust bar */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-white text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                Fast approval in minutes
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                No hidden fees
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Personalized rates
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOAN TYPES GRID */}
      <section id="loan-types" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Our Loan Solutions</h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              Whatever your goal, we have a loan designed to help you achieve it.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Personal Loan */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Personal Loan</h3>
              <p className="text-primary font-medium text-lg mt-1">From 7.99% APR</p>
              <p className="mt-4 text-dark/70">
                Flexible unsecured loans for travel, debt consolidation, home improvement, or any personal need.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Apply for Personal Loan <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Home Loan */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Home className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Home Loan</h3>
              <p className="text-primary font-medium text-lg mt-1">From 5.49% APR</p>
              <p className="mt-4 text-dark/70">
                Purchase, refinance, or build your dream home with competitive mortgage rates.
              </p>
              <a href="/home-loan" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Explore Home Loans <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Business Loan */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Business Loan</h3>
              <p className="text-primary font-medium text-lg mt-1">From 6.99% APR</p>
              <p className="mt-4 text-dark/70">
                Working capital, equipment financing, and expansion loans to help your business grow.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Apply for Business Loan <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Auto Loan */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Car className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Auto Loan</h3>
              <p className="text-primary font-medium text-lg mt-1">From 4.99% APR</p>
              <p className="mt-4 text-dark/70">
                Finance your next car, truck, or motorcycle with fast approval and low monthly payments.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Get Auto Loan <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* RATES HIGHLIGHT */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Today’s Loan Rates</h2>
          </div>

          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-8 py-6 font-semibold">Loan Type</th>
                  <th className="px-8 py-6 font-semibold text-center">Starting APR</th>
                  <th className="px-8 py-6 font-semibold text-center">Term Length</th>
                  <th className="px-8 py-6 font-semibold text-center">Min. Loan Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">Personal Loan</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">7.99%</td>
                  <td className="px-8 py-6 text-center">12–60 months</td>
                  <td className="px-8 py-6 text-center">$1,000</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">Home Mortgage</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">5.49%</td>
                  <td className="px-8 py-6 text-center">15–30 years</td>
                  <td className="px-8 py-6 text-center">$100,000</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">Business Loan</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">6.99%</td>
                  <td className="px-8 py-6 text-center">12–84 months</td>
                  <td className="px-8 py-6 text-center">$10,000</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">Auto Loan</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">4.99%</td>
                  <td className="px-8 py-6 text-center">24–84 months</td>
                  <td className="px-8 py-6 text-center">$5,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center text-xs text-dark/50 mt-6">
            Rates as of March 2026. Actual rates depend on credit score, loan amount, and term. Subject to approval.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US FOR LOANS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark">Why borrowers choose Standard Union Capital</h2>
              <div className="mt-8 space-y-8">
                {[
                  { icon: <ShieldCheck className="w-6 h-6" />, title: "Fast & Simple Approval", desc: "Get pre-approved in minutes with minimal paperwork" },
                  { icon: <DollarSign className="w-6 h-6" />, title: "Transparent Pricing", desc: "No hidden fees or surprise charges" },
                  { icon: <TrendingUp className="w-6 h-6" />, title: "Competitive Rates", desc: "Among the lowest in the industry" },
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
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop"
                alt="Person signing loan documents at Standard Union Capital"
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
          <h2 className="text-3xl md:text-4xl font-bold">Ready to get the funds you need?</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Apply in minutes and receive your personalized rates instantly.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
          >
            Apply for a Loan Now
          </a>
        </div>
      </section>
    </div>
  );
}