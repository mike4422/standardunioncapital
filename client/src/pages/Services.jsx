// client/src/pages/Services.jsx
import React from 'react';
import { CreditCard, DollarSign, ShieldCheck, Building2, PiggyBank, Globe, TrendingUp, Users, ArrowRight } from 'lucide-react';

export default function Services() {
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
              OUR SERVICES
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Banking solutions that empower you
            </h1>
            <p className="mt-6 text-xl text-white/90">
              From everyday accounts to sophisticated investment and lending products — everything you need in one trusted place.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Open an Account
              </a>
              <a
                href="#all-services"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                Explore all services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ALL SERVICES GRID */}
      <section id="all-services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Everything you need for your financial life</h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              Comprehensive banking services designed for individuals, families, and businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <CreditCard className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Debit & Credit Cards</h3>
              <p className="mt-3 text-dark/70">
                Contactless payments, cashback rewards, and instant virtual cards. Accepted worldwide.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Get your card <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Service 2 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Personal & Business Loans</h3>
              <p className="mt-3 text-dark/70">
                Competitive rates for home loans, personal loans, auto loans, and business expansion.
              </p>
              <a href="/home-loan" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Explore loans <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Service 3 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <PiggyBank className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">High-Yield Savings & Deposits</h3>
              <p className="mt-3 text-dark/70">
                Earn up to 4.25% APY with no fees and full flexibility.
              </p>
              <a href="/savings" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Start saving <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Service 4 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Investment Funds</h3>
              <p className="mt-3 text-dark/70">
                Professionally managed equity, balanced, and sustainable funds with low fees.
              </p>
              <a href="/funds" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Start investing <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Service 5 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Insurance Products</h3>
              <p className="mt-3 text-dark/70">
                Life, health, travel, and asset protection plans tailored to your needs.
              </p>
              <a href="#" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Service 6 */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Business Banking</h3>
              <p className="mt-3 text-dark/70">
                Checking accounts, payroll, merchant services, and business loans.
              </p>
              <a href="#" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                For businesses <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY OUR SERVICES STAND OUT */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark">Built for real life</h2>
              <p className="mt-4 text-dark/70">
                Every service is designed with simplicity, transparency, and your financial success in mind.
              </p>
              <div className="mt-10 space-y-6">
                {[
                  { icon: <ShieldCheck className="w-6 h-6" />, title: "Zero hidden fees", desc: "What you see is what you pay" },
                  { icon: <Users className="w-6 h-6" />, title: "24/7 support", desc: "Real humans ready to help anytime" },
                  { icon: <Globe className="w-6 h-6" />, title: "Global access", desc: "Use anywhere in the world" },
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
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop"
                alt="Person using Standard Union Capital mobile banking app"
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
          <h2 className="text-3xl md:text-4xl font-bold">Ready to experience better banking?</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Open your account in minutes and unlock all our services instantly.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
          >
            Open Account — It’s Free
          </a>
        </div>
      </section>
    </div>
  );
}