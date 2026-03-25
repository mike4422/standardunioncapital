import React from 'react';
import { CreditCard, DollarSign, ShieldCheck } from 'lucide-react';

/**
 * ServicesSection.jsx
 * Renders a professional services overview section with three service cards:
 * - Cards
 * - Loans
 * - Insurances
 *
 * Each card has a large icon, title, short description, and a "Learn more" CTA.
 *
 * Props:
 *  - services (array) optional: override default services
 */

const defaultServices = [
  {
    key: 'cards',
    title: 'Cards',
    desc: 'Flexible debit and credit card options with contactless payments, rewards and global acceptance.',
    Icon: CreditCard,
  },
  {
    key: 'loans',
    title: 'Loans',
    desc: 'Personal and business loans with competitive rates and flexible repayment plans to suit your needs.',
    Icon: DollarSign,
  },
  {
    key: 'insurances',
    title: 'Insurances',
    desc: 'Comprehensive insurance products that protect what matters — from life to assets and travel.',
    Icon: ShieldCheck,
  },
];

export default function ServicesSection({ services = defaultServices }) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Services</h2>
          <p className="mt-4 text-gray-600">Explore our core products designed to give you financial freedom and peace of mind.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.key} className="group bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow h-full flex flex-col">
              <div className="flex items-center justify-center h-20 w-20 rounded-xl bg-white/80 text-[#005F9E] mb-6 mx-auto">
                <s.Icon className="w-10 h-10" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 text-center">{s.title}</h3>
              <p className="mt-3 text-gray-600 text-center flex-1">{s.desc}</p>

              <div className="mt-6 text-center">
                <a href={`#${s.key}`} className="inline-block rounded-full px-5 py-2.5 bg-[#005F9E] text-white font-semibold hover:brightness-105">
                  Learn more
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
