// client/src/components/ServicesSection.jsx
import React from 'react';
import { Link } from "react-router-dom";
import { CreditCard, DollarSign, ShieldCheck } from 'lucide-react';

const defaultServices = [
  {
    key: 'cards',
    title: 'Cards',
    desc: 'Flexible debit and credit card options with contactless payments, rewards and global acceptance.',
    Icon: CreditCard,
    link: '#cards',
  },
  {
    key: 'loans',
    title: 'Loans',
    desc: 'Personal, business, and home loans with competitive rates and flexible repayment plans.',
    Icon: DollarSign,
    link: '/loans',        // Uses React Router Link
  },
  {
    key: 'insurances',
    title: 'Insurances',
    desc: 'Comprehensive protection for life, assets, travel, and what matters most to you.',
    Icon: ShieldCheck,
    link: '#insurances',
  },
];

export default function ServicesSection({ services = defaultServices }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        {/* Premium Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dark leading-tight">
            Banking services that work for you
          </h2>
          <p className="mt-5 text-xl text-dark/70">
            From everyday banking to loans and protection — everything you need in one trusted place.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div
              key={s.key}
              className="group bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full"
            >
              {/* Icon */}
              <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:scale-110 transition-transform">
                <s.Icon className="w-9 h-9" />
              </div>

              <h3 className="text-2xl font-semibold text-dark">{s.title}</h3>

              <p className="mt-3 text-dark/70 flex-1 leading-relaxed">
                {s.desc}
              </p>

              {/* CTA */}
              <div className="mt-8">
                {s.link.startsWith('/') ? (
                  <Link
                    to={s.link}
                    className="inline-flex items-center justify-center w-full btn-primary py-3.5 text-base font-semibold"
                  >
                    Learn more
                  </Link>
                ) : (
                  <a
                    href={s.link}
                    className="inline-flex items-center justify-center w-full btn-primary py-3.5 text-base font-semibold"
                  >
                    Learn more
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};