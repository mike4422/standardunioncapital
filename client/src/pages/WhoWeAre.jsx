// client/src/pages/WhoWeAre.jsx
import React from 'react';
import { Users, ShieldCheck, TrendingUp, Globe, Award, HeartHandshake, ArrowRight } from 'lucide-react';

export default function WhoWeAre() {
  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[70vh] min-h-[520px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              WHO WE ARE
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              People-first banking,<br />built with purpose
            </h1>
            <p className="mt-6 text-xl text-white/90">
              We’re a modern digital bank founded on trust, transparency, and technology — here to make finance simpler and more human.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/signup"
                className="btn-primary px-8 py-4 text-lg font-semibold"
              >
                Join Our Story
              </a>
              <a
                href="#team"
                className="px-8 py-4 rounded-2xl border border-white/60 text-white font-medium hover:bg-white/10 transition"
              >
                Meet the team
              </a>
            </div>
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
              <div className="mt-8 space-y-6 text-dark/70 text-lg">
                <p>
                  Standard Union Capital was founded in 2018 by a team of bankers, engineers, and designers who were tired of outdated banking experiences.
                </p>
                <p>
                  We believed banking should be simple, transparent, and actually helpful. So we built a digital-first bank that puts customers in control — with better rates, zero hidden fees, and world-class service.
                </p>
                <p>
                  Today, we serve millions of individuals and businesses across the United States and internationally, delivering modern banking that feels human.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
                  alt="Standard Union Capital founding team"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Our Core Values</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck className="w-8 h-8" />,
                title: "Trust First",
                desc: "We never compromise on security or transparency. Your money is always safe and your data is always private.",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Human-Centered",
                desc: "Technology should make life easier. Every feature is designed with real people and real needs in mind.",
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Relentless Innovation",
                desc: "We move fast, test constantly, and ship improvements every week to stay ahead of your financial needs.",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="group bg-white rounded-3xl p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-dark">{value.title}</h4>
                <p className="mt-3 text-dark/70">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP / TEAM */}
      <section id="team" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">Meet the Leadership Team</h2>
            <p className="mt-3 text-dark/70">Experienced bankers and innovators who believe in better banking</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Sarah Chen", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400" },
              { name: "Michael Torres", role: "Chief Financial Officer", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400" },
              { name: "Priya Patel", role: "Chief Technology Officer", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400" },
              { name: "David Okoro", role: "Chief Product Officer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400" },
            ].map((person, i) => (
              <div key={i} className="text-center group">
                <div className="rounded-3xl overflow-hidden shadow-sm mb-4 group-hover:shadow-xl transition-all">
                  <img src={person.img} alt={person.name} className="w-full aspect-square object-cover" loading="lazy" />
                </div>
                <h4 className="font-semibold text-dark">{person.name}</h4>
                <p className="text-dark/60 text-sm">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">Be part of our story</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Join millions of customers who trust Standard Union Capital with their financial future.
          </p>
          <a
            href="/signup"
            className="mt-8 inline-flex items-center justify-center btn-primary text-lg px-10 py-4 bg-white text-primary hover:bg-white/90"
          >
            Open Your Account Today
          </a>
        </div>
      </section>
    </div>
  );
}