// client/src/pages/FAQ.jsx
import React, { useState } from 'react';
import { ChevronDown, Search, ShieldCheck, Award } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      q: "How do I open an account with Standard Union Capital?",
      a: "Opening an account takes less than 5 minutes. Simply click 'Open Account', provide your details, upload your ID, and we’ll verify your identity instantly.",
    },
    {
      q: "Is my money safe and FDIC insured?",
      a: "Yes. All deposits are FDIC insured up to $250,000 per depositor. We also use bank-grade 256-bit encryption and real-time fraud monitoring.",
    },
    {
      q: "Are there any monthly fees or hidden charges?",
      a: "No monthly fees, no overdraft fees, and no minimum balance requirements on our savings and checking accounts. All fees are clearly displayed before any transaction.",
    },
    {
      q: "How fast are transfers and deposits?",
      a: "Instant transfers between Standard Union Capital accounts. ACH transfers typically complete in 1–3 business days. Mobile check deposits are usually available the same day.",
    },
    {
      q: "What are the current savings rates?",
      a: "Our High-Yield Savings Account currently offers up to 4.25% APY. Rates are competitive and updated monthly. Fixed deposits offer even higher rates depending on the term.",
    },
    {
      q: "Do you support international customers?",
      a: "Yes. We welcome customers from over 190 countries. International applicants will need a valid passport or national ID and may be asked for additional verification documents.",
    },
    {
      q: "How do I reset my password or recover my account?",
      a: "Click 'Forgot password?' on the login page. You’ll receive a secure link via email or SMS. Our 24/7 support team is also available if you need assistance.",
    },
    {
      q: "Can I get a loan or credit card?",
      a: "Absolutely. We offer personal loans, home loans, business loans, and credit cards. You can apply directly from your dashboard or from the Loans / Cards sections.",
    },
  ];

  // Filter FAQs based on search
  const filteredFaqs = faqs.filter((faq) =>
    faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
    faq.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-light">
      {/* HERO BANNER */}
      <section className="relative h-[65vh] min-h-[480px] flex items-center overflow-hidden bg-[#22303B]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/85 via-[#22303B]/70 to-primary/40" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <Award className="w-4 h-4" />
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Got questions?<br />We’ve got answers.
            </h1>
            <p className="mt-6 text-xl text-white/90">
              Everything you need to know about banking with Standard Union Capital.
            </p>
          </div>
        </div>
      </section>

      {/* SEARCH & ACCORDION */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mb-12">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-dark/40">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-primary text-dark placeholder:text-dark/40"
            />
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-3xl overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between px-8 py-6 text-left hover:bg-gray-50 transition"
                    >
                      <span className="text-lg font-medium text-dark pr-8">{faq.q}</span>
                      <ChevronDown
                        className={`w-6 h-6 text-primary transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-8 pb-8 text-dark/70 leading-relaxed border-t">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 text-dark/50">
                No matching questions found. Try a different search term.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* STILL HAVE QUESTIONS */}
      <section className="py-20 bg-[#F4F7FA]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-dark">Still have questions?</h2>
            <p className="mt-4 text-dark/70">
              Our banking specialists are available 24/7 to help you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="btn-primary px-8 py-4 text-lg"
              >
                Contact Support
              </a>
              <a
                href="tel:1-800-555-0199"
                className="px-8 py-4 rounded-2xl border border-primary text-primary font-medium hover:bg-white transition"
              >
                Call 1-800-555-0199
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}