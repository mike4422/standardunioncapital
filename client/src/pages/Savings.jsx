// client/src/pages/Savings.jsx
import React from 'react';
import { TrendingUp, ShieldCheck, DollarSign, PiggyBank, Calendar, ArrowRight, Award } from 'lucide-react';

export default function Savings() {
  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1574601621762-8b9b5e8c9c0e?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              UP TO 4.25% APY
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Grow your money faster with <span className="text-primary">high-yield savings</span>
            </h1>

            <p className="mt-6 text-xl text-white/90">
              No fees. No minimums. Earn 10× more than the national average — all in one simple account.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Open Savings Account — Free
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
                FDIC Insured up to $250,000
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                4.25% APY
              </div>
              <div className="flex items-center gap-2">
                <PiggyBank className="w-5 h-5" />
                Instant transfers
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAVINGS OPTIONS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Choose the savings plan that fits your life</h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              From everyday high-yield savings to locked-in fixed deposits — we make growing your money effortless.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* High-Yield Savings */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">High-Yield Savings</h3>
              <p className="text-primary font-medium text-lg mt-1">4.25% APY</p>
              <p className="mt-4 text-dark/70">
                Earn more on every dollar. No monthly fees, no minimum balance, and unlimited transfers.
              </p>
              <ul className="mt-8 space-y-3 text-sm">
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Interest compounded daily</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Instant deposits & withdrawals</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Mobile check deposit</li>
              </ul>
              <a href="/signup" className="mt-10 block text-primary font-medium flex items-center gap-2">
                Open High-Yield Savings <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Fixed Deposit */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Fixed Deposit</h3>
              <p className="text-primary font-medium text-lg mt-1">Up to 5.10% APY</p>
              <p className="mt-4 text-dark/70">
                Lock in a guaranteed rate for 3–36 months. Perfect for money you won’t need right away.
              </p>
              <ul className="mt-8 space-y-3 text-sm">
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Higher rates than savings</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Flexible terms</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Automatic renewal option</li>
              </ul>
              <a href="/signup" className="mt-10 block text-primary font-medium flex items-center gap-2">
                Start a Fixed Deposit <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Goal-Based Savings */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <PiggyBank className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Goal-Based Savings</h3>
              <p className="text-primary font-medium text-lg mt-1">Custom sub-accounts</p>
              <p className="mt-4 text-dark/70">
                Create separate savings pots for vacation, emergency fund, house down payment, or anything else.
              </p>
              <ul className="mt-8 space-y-3 text-sm">
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Auto-save rules</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Progress tracking</li>
                <li className="flex items-center gap-3"><span className="text-primary">✓</span> Same high yield on every goal</li>
              </ul>
              <a href="/signup" className="mt-10 block text-primary font-medium flex items-center gap-2">
                Set Up Your Goals <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CURRENT RATES */}
      <section id="rates" className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Competitive Rates That Actually Matter</h2>
          </div>

          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="text-left px-8 py-6 font-semibold">Account Type</th>
                  <th className="px-8 py-6 font-semibold text-center">APY</th>
                  <th className="px-8 py-6 font-semibold text-center">Minimum Balance</th>
                  <th className="px-8 py-6 font-semibold text-center">Fees</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">High-Yield Savings</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">4.25%</td>
                  <td className="px-8 py-6 text-center">$0</td>
                  <td className="px-8 py-6 text-center text-emerald-600 font-medium">$0</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">6-Month Fixed Deposit</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">4.80%</td>
                  <td className="px-8 py-6 text-center">$1,000</td>
                  <td className="px-8 py-6 text-center text-emerald-600 font-medium">$0</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-8 py-6 font-medium">12-Month Fixed Deposit</td>
                  <td className="px-8 py-6 text-center text-primary font-semibold">5.10%</td>
                  <td className="px-8 py-6 text-center">$1,000</td>
                  <td className="px-8 py-6 text-center text-emerald-600 font-medium">$0</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-center text-xs text-dark/50 mt-6">
            Rates as of March 2026. APY = Annual Percentage Yield. Rates may vary and are subject to change.
          </p>
        </div>
      </section>

      {/* WHY SAVE WITH US */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark">Your money works harder here</h2>
              <div className="mt-8 space-y-8">
                {[
                  { icon: <DollarSign className="w-6 h-6" />, title: "No hidden fees", desc: "Ever." },
                  { icon: <ShieldCheck className="w-6 h-6" />, title: "Bank-grade security", desc: "FDIC insured + 256-bit encryption" },
                  { icon: <TrendingUp className="w-6 h-6" />, title: "Daily compounding", desc: "Interest added every single day" },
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

            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1556742111-a8e033f3d2c3?q=80&w=1200&auto=format&fit=crop"
                alt="High-yield savings growth chart"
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
          <h2 className="text-3xl md:text-4xl font-bold">Start earning more today</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Open a savings account in under 3 minutes. No credit check. No paperwork.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
          >
            Open Your Savings Account
          </a>
        </div>
      </section>
    </div>
  );
}