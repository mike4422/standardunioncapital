// client/src/pages/Funds.jsx
import React from 'react';
import { TrendingUp, ShieldCheck, PieChart, Globe, Award, ArrowRight, Users } from 'lucide-react';

export default function Funds() {
  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              PROFESSIONALLY MANAGED FUNDS
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Invest in your future with <span className="text-primary">expert-managed funds</span>
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Diversified portfolios. Low fees. Real-time performance tracking — all from your Standard Union Capital account.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Start Investing — Free
              </a>
              <a
                href="#funds"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                Explore all funds
              </a>
            </div>

            {/* Trust bar */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-white text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                SEC Regulated
              </div>
              <div className="flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                0.25% Avg. Expense Ratio
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                $1.2B+ Assets Under Management
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AVAILABLE FUNDS GRID */}
      <section id="funds" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Our Investment Funds</h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              Choose from professionally managed funds designed for every goal and risk level.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Fund 1 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8" />
              </div>
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-semibold text-dark">Growth Equity Fund</h3>
                <span className="text-primary font-medium">+18.4% YTD</span>
              </div>
              <p className="text-sm text-dark/60 mt-1">High-growth U.S. stocks</p>
              <p className="mt-4 text-dark/70 text-sm leading-relaxed">
                Focused on technology, healthcare, and consumer innovation companies with strong earnings momentum.
              </p>
              <div className="mt-8 flex justify-between text-xs">
                <div>
                  <span className="block text-dark/60">Min. Investment</span>
                  <span className="font-semibold">$500</span>
                </div>
                <div>
                  <span className="block text-dark/60">Expense Ratio</span>
                  <span className="font-semibold">0.18%</span>
                </div>
                <div>
                  <span className="block text-dark/60">Risk Level</span>
                  <span className="font-semibold text-amber-600">Medium-High</span>
                </div>
              </div>
              <a href="/signup" className="mt-8 inline-flex items-center justify-center w-full bg-primary text-white rounded-2xl py-3 font-medium hover:brightness-110 transition">
                Invest Now
              </a>
            </div>

            {/* Fund 2 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <PieChart className="w-8 h-8" />
              </div>
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-semibold text-dark">Balanced Income Fund</h3>
                <span className="text-primary font-medium">+9.2% YTD</span>
              </div>
              <p className="text-sm text-dark/60 mt-1">60% stocks • 40% bonds</p>
              <p className="mt-4 text-dark/70 text-sm leading-relaxed">
                Steady growth with regular dividend income. Ideal for conservative investors seeking balance.
              </p>
              <div className="mt-8 flex justify-between text-xs">
                <div>
                  <span className="block text-dark/60">Min. Investment</span>
                  <span className="font-semibold">$250</span>
                </div>
                <div>
                  <span className="block text-dark/60">Expense Ratio</span>
                  <span className="font-semibold">0.22%</span>
                </div>
                <div>
                  <span className="block text-dark/60">Risk Level</span>
                  <span className="font-semibold text-emerald-600">Medium</span>
                </div>
              </div>
              <a href="/signup" className="mt-8 inline-flex items-center justify-center w-full bg-primary text-white rounded-2xl py-3 font-medium hover:brightness-110 transition">
                Invest Now
              </a>
            </div>

            {/* Fund 3 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Globe className="w-8 h-8" />
              </div>
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-semibold text-dark">Global Sustainable Fund</h3>
                <span className="text-primary font-medium">+14.7% YTD</span>
              </div>
              <p className="text-sm text-dark/60 mt-1">ESG • International</p>
              <p className="mt-4 text-dark/70 text-sm leading-relaxed">
                Invest in companies making a positive impact on the environment and society worldwide.
              </p>
              <div className="mt-8 flex justify-between text-xs">
                <div>
                  <span className="block text-dark/60">Min. Investment</span>
                  <span className="font-semibold">$500</span>
                </div>
                <div>
                  <span className="block text-dark/60">Expense Ratio</span>
                  <span className="font-semibold">0.29%</span>
                </div>
                <div>
                  <span className="block text-dark/60">Risk Level</span>
                  <span className="font-semibold text-amber-600">Medium-High</span>
                </div>
              </div>
              <a href="/signup" className="mt-8 inline-flex items-center justify-center w-full bg-primary text-white rounded-2xl py-3 font-medium hover:brightness-110 transition">
                Invest Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY INVEST WITH US */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <h2 className="text-3xl md:text-4xl font-bold text-dark">Smart investing, made simple</h2>
              <p className="mt-4 text-dark/70">
                No need for a separate brokerage. Invest directly from your Standard Union Capital account with expert guidance and zero commission on fund purchases.
              </p>

              <div className="mt-10 space-y-8">
                {[
                  { icon: <ShieldCheck className="w-6 h-6" />, title: "Diversified & Secure", desc: "Every fund is professionally managed and risk-adjusted" },
                  { icon: <Users className="w-6 h-6" />, title: "No Hidden Fees", desc: "Transparent low expense ratios — no trading commissions" },
                  { icon: <TrendingUp className="w-6 h-6" />, title: "Real-Time Tracking", desc: "Monitor performance instantly in the app" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark">{item.title}</h4>
                      <p className="text-dark/70 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1590283603385-17ffb3c7f29f?q=80&w=1200&auto=format&fit=crop"
                  alt="Investment portfolio performance dashboard"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to grow your wealth?</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Start with as little as $250. No account minimums. No sales pressure.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
          >
            Open an Investment Account
          </a>
        </div>
      </section>
    </div>
  );
}