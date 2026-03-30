// client/src/pages/BusinessBanking.jsx
import React from 'react';
import { Building2, DollarSign, Users, CreditCard, TrendingUp, ShieldCheck, ArrowRight, Award } from 'lucide-react';

export default function BusinessBanking() {
  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              FOR BUSINESSES
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Banking that scales with your business
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Fast payments, smart tools, and dedicated support — everything your business needs to thrive.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Open Business Account — Free
              </a>
              <a
                href="#products"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                See all products
              </a>
            </div>

            {/* Trust bar */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-white text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                FDIC Insured
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                0% monthly fees
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                24/7 business support
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section id="products" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Business Banking Products</h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              Powerful tools designed to help your business save time and grow faster.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Business Checking */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Business Checking</h3>
              <p className="text-primary font-medium text-lg mt-1">No monthly fees</p>
              <p className="mt-4 text-dark/70">
                Unlimited transactions, instant transfers, multi-user access, and built-in expense tracking.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Open Business Checking <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Business Savings */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <DollarSign className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">High-Yield Business Savings</h3>
              <p className="text-primary font-medium text-lg mt-1">Up to 4.25% APY</p>
              <p className="mt-4 text-dark/70">
                Earn more on your reserves with no minimum balance and easy access.
              </p>
              <a href="/savings" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Start earning <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Business Loans & Credit */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <CreditCard className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Business Loans & Credit Lines</h3>
              <p className="text-primary font-medium text-lg mt-1">From 6.99% APR</p>
              <p className="mt-4 text-dark/70">
                Working capital, equipment financing, invoice financing, and business credit cards.
              </p>
              <a href="/loans" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Apply for funding <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Payroll & HR */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Payroll & Team Payments</h3>
              <p className="mt-4 text-dark/70">
                Automated payroll, direct deposits, expense cards for employees, and tax filing tools.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Set up payroll <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Merchant Services */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <CreditCard className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Merchant Services</h3>
              <p className="mt-4 text-dark/70">
                Accept payments online and in-store with low fees and instant deposits.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Get started <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Treasury Management */}
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Treasury & Cash Management</h3>
              <p className="mt-4 text-dark/70">
                Advanced tools for cash flow forecasting, multi-account management, and investment options.
              </p>
              <a href="/signup" className="mt-8 inline-flex items-center gap-2 text-primary font-medium">
                Learn more <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY BUSINESSES CHOOSE US */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark">Built for business owners who move fast</h2>
              <div className="mt-8 space-y-8">
                {[
                  { icon: <ShieldCheck className="w-6 h-6" />, title: "Zero monthly fees", desc: "No maintenance fees on checking or savings" },
                  { icon: <Users className="w-6 h-6" />, title: "Team access & controls", desc: "Add employees with custom permissions" },
                  { icon: <TrendingUp className="w-6 h-6" />, title: "Real-time insights", desc: "Cash flow dashboards and automated reports" },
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
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop"
                alt="Business owner using Standard Union Capital dashboard"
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
          <h2 className="text-3xl md:text-4xl font-bold">Ready to power your business?</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Open a free business account in minutes and unlock all our tools instantly.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
          >
            Open Business Account
          </a>
        </div>
      </section>
    </div>
  );
}