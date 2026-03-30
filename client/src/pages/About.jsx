// client/src/pages/About.jsx
import React from 'react';
import { Users, ShieldCheck, TrendingUp, Globe, Award, HeartHandshake } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-light">
      {/* HERO BANNER - NEW IMAGE */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#22303B]/70 via-[#22303B]/50 to-transparent" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md text-white text-sm font-medium rounded-3xl mb-4">
              EST. 2018
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Banking that puts <span className="text-primary">you</span> first
            </h1>
            <p className="mt-6 text-xl text-white/90 max-w-md">
              At Standard Union Capital, trust is our foundation. We combine cutting-edge technology with human-centered service to deliver modern banking that actually feels good.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg"
              >
                Open an Account
              </a>
              <a
                href="/contact"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                Meet the Team
              </a>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="absolute bottom-12 left-1/2 md:left-auto md:right-12 flex flex-wrap gap-x-8 gap-y-3 text-white text-sm font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <span>FDIC Insured</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5" />
            <span>Best Digital Bank 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5" />
            <span>4.9M+ Happy Customers</span>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-4xl font-bold text-dark leading-tight">
                From a simple idea to a trusted financial partner
              </h2>
              <div className="mt-8 space-y-8 text-dark/70">
                <p className="text-lg">
                  Standard Union Capital was founded in 2018 with one mission: to make banking simple, transparent, and genuinely helpful. 
                  While traditional banks were stuck in the past, we built a digital-first institution that puts customers in control.
                </p>
                <p className="text-lg">
                  Today we serve millions of individuals and businesses across the country with high-yield savings, instant transfers, 
                  smart loans, and world-class customer support — all from one beautifully designed app.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-4xl font-bold text-primary">2018</div>
                  <div className="text-sm font-medium text-dark/70 mt-1">Founded in San Francisco</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary">2022</div>
                  <div className="text-sm font-medium text-dark/70 mt-1">4 million customers milestone</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-primary">2025</div>
                  <div className="text-sm font-medium text-dark/70 mt-1">Named Best Digital Bank</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
                  alt="Standard Union Capital team brainstorming in modern office"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-dark">Our Mission</h3>
              </div>
              <p className="text-dark/70 text-lg leading-relaxed">
                To deliver secure, modern banking that empowers every customer to save, spend, and grow their wealth with confidence and ease.
              </p>
              <ul className="mt-8 space-y-4">
                {["Security first — always", "Radical transparency", "Customer success above all"].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-primary">✓</span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-semibold text-dark">Our Vision</h3>
              </div>
              <p className="text-dark/70 text-lg leading-relaxed">
                To become the world’s most loved digital bank — where technology and humanity come together to redefine what banking can be.
              </p>
              <ul className="mt-8 space-y-4">
                {["Borderless and inclusive finance", "Innovation that serves people", "A bank you actually enjoy using"].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-primary">✓</span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Our Core Values</h2>
            <p className="mt-3 text-dark/70 max-w-md mx-auto">
              These principles guide every decision we make — from product design to customer support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <ShieldCheck className="w-8 h-8" />, title: "Trust First", desc: "We never compromise on security or transparency." },
              { icon: <Users className="w-8 h-8" />, title: "Human-Centered", desc: "Technology should make life easier." },
              { icon: <TrendingUp className="w-8 h-8" />, title: "Relentless Innovation", desc: "We move fast and ship improvements every week." },
            ].map((value, i) => (
              <div key={i} className="group bg-gray-50 rounded-3xl p-8 hover:shadow-lg transition-all duration-300">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-dark">{value.title}</h4>
                <p className="mt-3 text-dark/70">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="py-12 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 text-center">
            <div><div className="text-5xl font-bold">4.9M</div><div className="text-sm tracking-widest uppercase mt-2 opacity-75">Customers</div></div>
            <div><div className="text-5xl font-bold">$28B</div><div className="text-sm tracking-widest uppercase mt-2 opacity-75">In Deposits</div></div>
            <div><div className="text-5xl font-bold">99.99%</div><div className="text-sm tracking-widest uppercase mt-2 opacity-75">Uptime</div></div>
            <div><div className="text-5xl font-bold">4.8s</div><div className="text-sm tracking-widest uppercase mt-2 opacity-75">Avg Support Response</div></div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-dark">Ready to experience better banking?</h2>
          <p className="mt-4 text-dark/70 text-lg max-w-md mx-auto">
            Join millions of people who already trust Standard Union Capital with their financial future.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary px-10 py-4 text-lg"
          >
            Open Your Account Today — It’s Free
          </a>
        </div>
      </section>
    </div>
  );
}