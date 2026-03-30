// client/src/components/LoanSection.jsx
import React from 'react';
import { DollarSign, Home, Building2 } from 'lucide-react';

/**
 * LoanSection.jsx
 * Dedicated loans section for the landing page.
 * Perfectly matches the design system used in:
 * - ServicesSection (icon cards, hover, primary color)
 * - AccountsSection (shadow-sm → hover:shadow-md, rounded-2xl)
 * - CreditDebitCardSection & InvestmentPlans (professional tone, spacing, CTAs)
 */

const loanTypes = [
  {
    key: 'personal',
    title: 'Personal Loan',
    desc: 'Fast, unsecured funding for any purpose — travel, debt consolidation, or home improvement.',
    Icon: DollarSign,
    teaser: 'From 7.99% APR',
    link: '/signup', // or your personal loan flow
  },
  {
    key: 'home',
    title: 'Home Loan',
    desc: 'Competitive mortgage rates with flexible terms. Buy, build, or refinance your dream home.',
    Icon: Home,
    teaser: 'From 5.49% APR',
    link: '/home-loan',
  },
  {
    key: 'business',
    title: 'Business Loan',
    desc: 'Fuel your business growth with working capital, equipment financing, or expansion loans.',
    Icon: Building2,
    teaser: 'From 6.99% APR',
    link: '/signup',
  },
];

export default function LoanSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        {/* Header - matches ServicesSection & InvestmentPlans exactly */}
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Loans Built for Your Goals
          </h2>
          <p className="mt-4 text-gray-600">
            Whether you need funds for personal dreams, a new home, or business growth — 
            we offer transparent rates and fast approvals.
          </p>
        </div>

        {/* Cards grid - identical style to ServicesSection + AccountsSection */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loanTypes.map((loan) => (
            <div
              key={loan.key}
              className="group bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow h-full flex flex-col"
            >
              {/* Icon circle - exact same as ServicesSection */}
              <div className="flex items-center justify-center h-20 w-20 rounded-xl bg-white/80 text-primary mb-6 mx-auto">
                <loan.Icon className="w-10 h-10" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 text-center">
                {loan.title}
              </h3>

              {/* Teaser rate */}
              <p className="mt-1 text-center text-primary font-medium text-sm">
                {loan.teaser}
              </p>

              <p className="mt-3 text-gray-600 text-center flex-1">
                {loan.desc}
              </p>

              {/* CTA area - matches pattern used in ServicesSection & InvestmentPlans */}
              <div className="mt-8 text-center">
                <a
                  href={loan.link}
                  className="inline-block rounded-full px-5 py-2.5 bg-primary text-white font-semibold hover:brightness-105 transition"
                >
                  Apply Now
                </a>
                <a
                  href="#"
                  className="block mt-3 text-sm font-medium text-primary hover:underline"
                >
                  Learn more
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Optional trust bar / small footer text - matches style used in other sections */}
        <div className="mt-12 text-center text-sm text-gray-500">
          *Rates are indicative. Actual rates and terms depend on credit profile.
          <span className="block mt-1">
            All loans are subject to approval.
          </span>
        </div>
      </div>
    </section>
  );
}