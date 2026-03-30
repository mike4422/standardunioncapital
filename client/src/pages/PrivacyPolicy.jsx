// client/src/pages/PrivacyPolicy.jsx
import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';

export default function PrivacyPolicy() {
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
              PRIVACY POLICY
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              Your privacy is our priority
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
            At Standard Union Capital, we are committed to protecting your personal information and maintaining your trust. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you use our website, mobile app, 
            and banking services.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">1. Information We Collect</h2>
          <p className="text-dark/70">
            We collect information you provide directly, such as when you create an account, apply for a loan, or contact support. 
            This includes your name, email, phone number, government ID, financial information, and transaction data.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">2. How We Use Your Information</h2>
          <p className="text-dark/70">
            We use your information to provide and improve our services, process transactions, comply with legal obligations, 
            prevent fraud, and communicate with you about your account and our products.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">3. Sharing Your Information</h2>
          <p className="text-dark/70">
            We do not sell your personal information. We may share it with trusted service providers, regulatory authorities, 
            or as required by law. All third parties are contractually obligated to protect your data.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">4. Data Security</h2>
          <p className="text-dark/70">
            We use industry-leading security measures including 256-bit encryption, multi-factor authentication, 
            and continuous monitoring to protect your information.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">5. Your Rights and Choices</h2>
          <p className="text-dark/70">
            You have the right to access, correct, delete, or restrict the processing of your personal data. 
            You can also opt out of certain marketing communications at any time.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">6. Cookies and Tracking</h2>
          <p className="text-dark/70">
            We use cookies and similar technologies to enhance your experience, analyze usage, and deliver personalized content. 
            You can manage your cookie preferences through your browser settings.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">7. International Transfers</h2>
          <p className="text-dark/70">
            If you are located outside the United States, your information may be transferred to and processed in the United States. 
            We ensure appropriate safeguards are in place.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">8. Children’s Privacy</h2>
          <p className="text-dark/70">
            Our services are not intended for children under 13. We do not knowingly collect personal information from children.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">9. Changes to This Policy</h2>
          <p className="text-dark/70">
            We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page.
          </p>

          <h2 className="text-2xl font-semibold text-dark mt-12">10. Contact Us</h2>
          <p className="text-dark/70">
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <div className="mt-4 bg-gray-50 rounded-2xl p-6">
            <p className="font-medium">Email:</p>
            <p className="text-primary">privacy@standardunioncapital.com</p>
            <p className="font-medium mt-4">Address:</p>
            <p className="text-dark/70">123 Union Capital Plaza, San Francisco, CA 94105</p>
          </div>
        </div>
      </div>

      {/* FINAL NOTE */}
      <section className="py-12 bg-white border-t">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center text-xs text-dark/50">
          This Privacy Policy is governed by the laws of the United States. By using our services, you consent to the practices described here.
        </div>
      </section>
    </div>
  );
}