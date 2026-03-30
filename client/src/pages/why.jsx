// client/src/pages/Why.jsx
import React from 'react';
import { ShieldCheck, TrendingUp, Globe, Users, Award, DollarSign, CheckCircle } from 'lucide-react';

export default function Why() {
  return (
    <div className="bg-light">
      {/* HERO - Premium fintech style inspired by Chime */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/80 via-[#22303B]/70 to-primary/30" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              BEST DIGITAL BANK 2025
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Why millions choose <span className="text-primary">Standard Union Capital</span>
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Higher returns. Zero hidden fees. Technology that actually works for you.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Open Account — Free
              </a>
              <a
                href="#comparison"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                See how we compare
              </a>
            </div>

            {/* Trust bar in hero */}
            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-white text-sm">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                FDIC Insured
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Up to 4.25% APY
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                24/7 Support
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                4.9M+ Customers
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY BENEFITS - Matches ServicesSection + WhyChooseUsSection style */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">
              Banking that finally works for you
            </h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              We built a better bank from the ground up — no legacy systems, no nonsense fees.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <DollarSign className="w-8 h-8" />,
                title: "Higher Returns",
                desc: "Earn up to 4.25% APY on savings — over 10× the national average.",
              },
              {
                icon: <ShieldCheck className="w-8 h-8" />,
                title: "Zero Fees",
                desc: "No monthly fees, no overdraft fees, no minimum balance requirements.",
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Instant Access",
                desc: "Real-time transfers, instant deposits, and fee-free ATM withdrawals.",
              },
            ].map((benefit, i) => (
              <div
                key={i}
                className="group bg-gray-50 rounded-3xl p-8 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-semibold text-dark">{benefit.title}</h3>
                <p className="mt-3 text-dark/70 flex-1">{benefit.desc}</p>
                <div className="mt-6 text-primary font-medium flex items-center gap-2">
                  Learn more
                  <span className="text-xl leading-none">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE - Directly inspired by Chime’s comparison section */}
      <section id="comparison" className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Standard Union Capital vs Traditional Banks</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="border-b-2 border-dark/10">
                  <th className="text-left py-6 px-6 font-semibold text-dark">Feature</th>
                  <th className="text-center py-6 px-6 font-semibold text-primary">Standard Union Capital</th>
                  <th className="text-center py-6 px-6 font-semibold text-dark/60">Bank of America</th>
                  <th className="text-center py-6 px-6 font-semibold text-dark/60">Chase</th>
                  <th className="text-center py-6 px-6 font-semibold text-dark/60">Wells Fargo</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { feature: "APY on Savings", us: "Up to 4.25%", others: "0.01%" },
                  { feature: "Monthly Fees", us: "$0", others: "$5–$25" },
                  { feature: "Overdraft Fees", us: "$0", others: "$35" },
                  { feature: "Minimum Balance", us: "$0", others: "$100–$1,500" },
                  { feature: "Instant Transfers", us: "Yes", others: "Extra fees" },
                  { feature: "24/7 Support", us: "Yes", others: "Limited" },
                ].map((row) => (
                  <tr key={row.feature} className="border-b border-dark/10 hover:bg-white">
                    <td className="py-6 px-6 font-medium text-dark">{row.feature}</td>
                    <td className="py-6 px-6 text-center font-semibold text-primary">{row.us}</td>
                    <td className="py-6 px-6 text-center text-dark/70">{row.others}</td>
                    <td className="py-6 px-6 text-center text-dark/70">{row.others}</td>
                    <td className="py-6 px-6 text-center text-dark/70">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TRUST & SECURITY */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="sticky top-8">
                <h2 className="text-3xl font-bold text-dark">Your money is always safe with us</h2>
                <p className="mt-4 text-dark/70">
                  We take security as seriously as you do. Every account is protected by bank-grade encryption and FDIC insurance.
                </p>
                <div className="mt-8 flex items-center gap-8 text-sm">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-primary" />
                    <div>
                      <div className="font-semibold">FDIC Insured</div>
                      <div className="text-dark/60">Up to $250,000</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-primary" />
                    <div>
                      <div className="font-semibold">256-bit Encryption</div>
                      <div className="text-dark/60">Bank level</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-6">
              {[
                { title: "Instant Fraud Alerts", desc: "Get notified the second anything unusual happens." },
                { title: "Card Lock in 1 Tap", desc: "Lock your card instantly if it’s misplaced." },
                { title: "Biometric Login", desc: "Face ID or fingerprint — no passwords needed." },
                { title: "24/7 Monitoring", desc: "Our team watches your account around the clock." },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-3xl p-6 hover:shadow-md transition">
                  <h4 className="font-semibold text-dark">{item.title}</h4>
                  <p className="text-dark/70 mt-2 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to join the better bank?</h2>
          <p className="mt-4 text-white/80 max-w-md mx-auto">
            Open your account in under 3 minutes. No credit check. No paperwork.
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