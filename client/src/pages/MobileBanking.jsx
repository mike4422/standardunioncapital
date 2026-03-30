// client/src/pages/MobileBanking.jsx
import React from 'react';
import { Smartphone, ArrowRight, ShieldCheck, Zap, Send, CreditCard, TrendingUp, Award } from 'lucide-react';

export default function MobileBanking() {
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
              MOBILE BANKING
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Banking in your pocket
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Instant transfers, mobile check deposit, real-time alerts, and full control — all from one beautiful app.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Get the App — Free
              </a>
              <a
                href="#features"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                See app features
              </a>
            </div>

            {/* App store buttons */}
            <div className="mt-12 flex items-center gap-4">
              <button className="bg-white text-dark px-6 py-3 rounded-2xl flex items-center gap-3 hover:scale-105 transition">
                <span className="text-xl"></span>
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </button>
              <button className="bg-white text-dark px-6 py-3 rounded-2xl flex items-center gap-3 hover:scale-105 transition">
                <span className="text-2xl">▶</span>
                <div className="text-left">
                  <div className="text-xs">GET IT ON</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Everything you need, right in your phone</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Instant Transfers</h3>
              <p className="mt-3 text-dark/70">Send money to friends, family, or other Standard Union Capital accounts instantly — 24/7.</p>
            </div>

            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <CreditCard className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Virtual & Physical Cards</h3>
              <p className="mt-3 text-dark/70">Create instant virtual cards and get your physical debit card delivered in days.</p>
            </div>

            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Send className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Mobile Check Deposit</h3>
              <p className="mt-3 text-dark/70">Deposit checks in seconds — funds available same day in most cases.</p>
            </div>

            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Real-Time Alerts</h3>
              <p className="mt-3 text-dark/70">Instant push notifications for every transaction, fraud attempts, and account activity.</p>
            </div>

            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Biometric Security</h3>
              <p className="mt-3 text-dark/70">Face ID, fingerprint, and PIN protection — your money stays safe.</p>
            </div>

            <div className="group bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-center w-14 h-14 bg-white rounded-2xl text-primary mb-6 group-hover:scale-110 transition-transform">
                <Smartphone className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-dark">Bill Pay & Autopay</h3>
              <p className="mt-3 text-dark/70">Pay bills, set up recurring payments, and track everything in one place.</p>
            </div>
          </div>
        </div>
      </section>

      {/* APP PREVIEW */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <h2 className="text-3xl font-bold text-dark">The most intuitive banking app you’ll ever use</h2>
              <p className="mt-4 text-dark/70">
                Designed from the ground up for speed, clarity, and control. Available on iOS and Android.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Instant balance updates",
                  "Custom spending categories",
                  "Goal-based savings trackers",
                  "Dark mode included",
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs">✓</div>
                    <span className="text-dark">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1616348436168-3b9f5c7c3a5d?q=80&w=1200&auto=format&fit=crop"
                  alt="Standard Union Capital mobile app screenshot"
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
          <h2 className="text-3xl md:text-4xl font-bold">Take control of your money on the go</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Download the app today and experience banking that actually works for you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/signup"
              className="btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
            >
              Open Account &amp; Get the App
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}