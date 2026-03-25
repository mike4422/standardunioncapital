import React from 'react';
import { Facebook, Twitter, Linkedin } from 'lucide-react';

/**
 * ContactUsSection.jsx
 * - Two-column contact section (id="contact") to be linked from navbar "Get in touch" button
 * - Left column: heading, description, tiny social icons
 * - Right column: contact form (name, email, message) with CTA
 * - Background: milky (#F4F7FA) with a decorative base-blue (#005F9E) triangle on the right
 *
 * Usage:
 * <ContactUsSection />
 */

export default function ContactUsSection() {
  return (
    <section id="contact" className="relative py-20 bg-[#F4F7FA]">
      {/* Decorative blue triangle on the right */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 lg:w-2/5">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full block">
          <polygon points="0,0 100,0 100,100" fill="#005F9E" opacity="1" />
        </svg>
      </div>

      <div className="relative container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* Left - Text + social icons */}
          <div className="z-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Get in touch</h2>
            <p className="mt-4 text-gray-700 max-w-prose">
              Have a question or need help selecting the right product? Our team is ready to assist. Reach out and we will
              get back to you within one business day.
            </p>

            <div className="mt-6 flex items-center space-x-4">
              <a href="#" aria-label="Facebook" className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white/70 shadow-sm hover:bg-white">
                <Facebook className="w-4 h-4 text-[#005F9E]" />
              </a>

              <a href="#" aria-label="Twitter" className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white/70 shadow-sm hover:bg-white">
                <Twitter className="w-4 h-4 text-[#005F9E]" />
              </a>

              <a href="#" aria-label="LinkedIn" className="inline-flex items-center justify-center h-9 w-9 rounded-full bg-white/70 shadow-sm hover:bg-white">
                <Linkedin className="w-4 h-4 text-[#005F9E]" />
              </a>
            </div>

            <div className="mt-8 text-sm text-gray-600">
              {/* <div>Phone: <a href="tel:+1234567890" className="font-medium text-gray-800">+1 (234) 567-890</a></div> */}
              <div className="mt-2">Email: <a href="mailto:support@standardunion.com" className="font-medium text-gray-800">support@standardunion.com</a></div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div className="z-10">
            <form className="bg-white rounded-2xl p-6 shadow-md max-w-xl">
              <div className="grid grid-cols-1 gap-4">
                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Full name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    className="mt-2 block w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005F9E]/30"
                    placeholder="Your full name"
                  />
                </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-2 block w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005F9E]/30"
                    placeholder="you@example.com"
                  />
                </label>


                 <label className="block">
                    <span className="text-sm font-medium text-gray-700">Phone Number</span>
                 <input
                        type="tel"
                        placeholder="Your Phone Number"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#005F9E]"
                    />
                    </label>
                     <label className="block">
                    <span className="text-sm font-medium text-gray-700">Subject</span>
                    <input
                        type="text"
                        placeholder="Subject"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#005F9E]"
                    />
                    </label>

                <label className="block">
                  <span className="text-sm font-medium text-gray-700">Message</span>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="mt-2 block w-full rounded-lg border border-gray-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#005F9E]/30"
                    placeholder="Tell us a bit about what you need"
                  />
                </label>

                <div className="pt-2">
                  <button type="submit" className="inline-flex items-center justify-center rounded-full bg-[#005F9E] text-white px-6 py-3 font-semibold shadow hover:brightness-105">
                    Send message
                  </button>
                </div>

                <p className="text-xs text-gray-400">By contacting us you agree to our privacy policy. We’ll only use your information to respond to your inquiry.</p>
              </div>
            </form>
          </div>

        </div>
      </div>

      {/* Decorative blend to soften triangle edge */}
      <div className="absolute inset-y-0 right-0 w-1/2 lg:w-2/5 z-0 opacity-10">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full block">
          <polygon points="0,0 100,0 100,100" fill="#fff" />
        </svg>
      </div>
    </section>
  );
}
