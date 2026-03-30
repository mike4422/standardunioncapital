// client/src/pages/InvestmentServices.jsx
import React from 'react';
import { TrendingUp, PieChart, Globe, ShieldCheck, Award, ArrowRight } from 'lucide-react';

export default function InvestmentServices() {
  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1616348436168-3b9f5c7c3a5d?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              INVESTMENT SERVICES
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Grow your wealth with confidence
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Expert-managed funds, personalized portfolios, and powerful tools — all in one secure account.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Start Investing — Free
              </a>
              <a
                href="/funds"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                Browse funds
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Our Investment Solutions</h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              From beginner-friendly options to advanced portfolios — choose what works for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Managed Funds */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Professionally Managed Funds</h3>
              <p className="mt-3 text-dark/70">
                Equity, balanced, and sustainable funds with low expense ratios and strong historical performance.
              </p>
              <a href="/funds" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Explore funds <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Robo Advisor */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <PieChart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Smart Robo-Advisor</h3>
              <p className="mt-3 text-dark/70">
                Answer a few questions and get a personalized, diversified portfolio automatically rebalanced.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Get started <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Retirement Planning */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Retirement Accounts</h3>
              <p className="mt-3 text-dark/70">
                Traditional IRA, Roth IRA, and SEP plans with tax advantages and automated contributions.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Open retirement account <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Global Markets */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Global & ESG Investing</h3>
              <p className="mt-3 text-dark/70">
                Access international markets and invest in companies making a positive social and environmental impact.
              </p>
              <a href="/funds" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Discover global funds <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY INVEST WITH US */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark">Why investors trust us</h2>
              <div className="mt-8 space-y-8">
                {[
                  { icon: <ShieldCheck className="w-6 h-6" />, title: "SEC Regulated & Transparent", desc: "Full regulatory oversight and clear reporting" },
                  { icon: <TrendingUp className="w-6 h-6" />, title: "Low Fees", desc: "Average expense ratio of just 0.25%" },
                  { icon: <Award className="w-6 h-6" />, title: "Expert Guidance", desc: "Access to certified financial advisors when you need them" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm">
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
                src="https://images.unsplash.com/photo-1590283603385-17ffb3c7f29f?q=80&w=1200&auto=format&fit=crop"
                alt="Investment portfolio dashboard on Standard Union Capital"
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
          <h2 className="text-3xl md:text-4xl font-bold">Start building your future today</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Open an investment account in minutes — no minimums, no commissions on fund purchases.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
          >
            Open Investment Account
          </a>
        </div>
      </section>
    </div>
  );
}