// client/src/pages/Terms&Conditions.jsx
import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';

export default function TermsAndConditions() {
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
              <ShieldCheck className="w-4 h-4" />
              TERMS &amp; CONDITIONS
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Terms of Service
            </h1>
            <p className="mt-6 text-xl text-white/90">
              Last updated: March 25, 2026
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 lg:px-8 py-16">
        <div className="prose prose-gray max-w-none">
          <p className="text-dark/70 text-lg">
            Welcome to Standard Union Capital. By accessing or using our website, mobile application, or any of our banking services, you agree to be bound by these Terms &amp; Conditions.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">1. Acceptance of Terms</h2>
          <p className="text-dark/70">
            These Terms constitute a legally binding agreement between you and Standard Union Capital. If you do not agree with any part of these Terms, you must not use our services.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">2. Eligibility</h2>
          <p className="text-dark/70">
            You must be at least 18 years old and legally capable of entering into binding contracts. By using our services, you represent that you meet these requirements.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">3. Account Registration</h2>
          <p className="text-dark/70">
            You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">4. Services and Use</h2>
          <p className="text-dark/70">
            Our services include banking accounts, loans, investments, cards, and related financial products. You agree to use our services only for lawful purposes and in accordance with all applicable laws.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">5. Fees and Charges</h2>
          <p className="text-dark/70">
            Fees are clearly disclosed before any transaction. Some services are free; others may incur charges. You authorize us to deduct any applicable fees from your account.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">6. Privacy and Data Protection</h2>
          <p className="text-dark/70">
            Your privacy is governed by our Privacy Policy, which is incorporated into these Terms by reference.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">7. Intellectual Property</h2>
          <p className="text-dark/70">
            All content, logos, and materials on our platforms are the property of Standard Union Capital or its licensors. You may not copy, modify, or distribute them without prior written consent.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">8. Termination</h2>
          <p className="text-dark/70">
            We reserve the right to suspend or terminate your account at any time for violation of these Terms, fraud, or legal requirements.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">9. Limitation of Liability</h2>
          <p className="text-dark/70">
            To the fullest extent permitted by law, Standard Union Capital shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">10. Governing Law</h2>
          <p className="text-dark/70">
            These Terms are governed by the laws of the State of California, without regard to conflict of laws principles.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">11. Changes to Terms</h2>
          <p className="text-dark/70">
            We may update these Terms from time to time. Continued use of our services after changes constitutes your acceptance of the new Terms.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">12. Contact Us</h2>
          <p className="text-dark/70">
            If you have any questions about these Terms, please contact us at:
          </p>
          <div className="mt-4 bg-gray-50 rounded-2xl p-6">
            <p className="font-medium">Email:</p>
            <p className="text-primary">legal@standardunioncapital.com</p>
            <p className="font-medium mt-4">Address:</p>
            <p className="text-dark/70">123 Union Capital Plaza, San Francisco, CA 94105</p>
          </div>
        </div>
      </div>

      {/* FINAL NOTE */}
      <section className="py-12 bg-white border-t">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center text-xs text-dark/50">
          These Terms &amp; Conditions constitute the entire agreement between you and Standard Union Capital regarding the use of our services.
        </div>
      </section>
    </div>
  );
}