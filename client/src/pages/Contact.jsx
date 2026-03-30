// client/src/pages/Contact.jsx
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to your backend / email service later
    alert('Thank you! Your message has been received. We will reply within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '' });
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
        <div className="absolute inset-0 bg-gradient-to-br from-[#22303B]/80 via-[#22303B]/70 to-primary/30" />

        <div className="relative max-w-6xl mx-auto px-4 lg:px-8 z-10">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white text-sm font-semibold rounded-3xl mb-6">
              <ShieldCheck className="w-4 h-4" />
              24/7 SUPPORT
            </span>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
              We’re here to help — anytime
            </h1>

            <p className="mt-6 text-xl text-white/90">
              Whether you have a question about your account, need help with a transfer, or want to speak with an advisor, our team is ready.
            </p>

            <div className="mt-8 flex items-center gap-8 text-white text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <div>
                  <div className="font-medium">Call us</div>
                  <a href="tel:1-800-555-0199" className="hover:text-primary transition">1-800-555-0199</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <div>
                  <div className="font-medium">Email us</div>
                  <a href="mailto:support@standardunioncapital.com" className="hover:text-primary transition">support@standardunioncapital.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 -mt-10 relative z-20">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* CONTACT FORM */}
          <div className="lg:col-span-7 bg-white rounded-3xl shadow-xl p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-dark mb-2">Send us a message</h2>
            <p className="text-dark/70 mb-8">We reply within 24 hours — usually much faster.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="you@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="label">Subject</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="input"
                  required
                >
                  <option value="">Select a topic</option>
                  <option value="Account">Account Inquiry</option>
                  <option value="Transfer">Transfer / Payment Issue</option>
                  <option value="Card">Card Support</option>
                  <option value="Loan">Loan Application</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className="input resize-y min-h-[160px]"
                  placeholder="How can we help you today?"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-2 text-lg py-4"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>

              <p className="text-xs text-dark/50 text-center">
                Your information is secure and will only be used to respond to your inquiry.
              </p>
            </form>
          </div>

          {/* SIDE INFORMATION */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone & Chat */}
            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-dark text-lg">Speak with us live</h3>
                  <p className="text-dark/70 mt-1">Available 24 hours a day, 7 days a week</p>
                  <a
                    href="tel:1-800-555-0199"
                    className="mt-6 block text-primary font-semibold hover:underline text-xl"
                  >
                    1-800-555-0199
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-dark text-lg">Send us an email</h3>
                  <p className="text-dark/70 mt-1">Average reply time: under 4 hours</p>
                  <a
                    href="mailto:support@standardunioncapital.com"
                    className="mt-6 text-primary font-medium hover:underline block"
                  >
                    support@standardunioncapital.com
                  </a>
                </div>
              </div>
            </div>

            {/* Office */}
            <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-dark text-lg">Visit our headquarters</h3>
                  <p className="text-dark/70 mt-1 leading-relaxed">
                    123 Union Capital Plaza<br />
                    San Francisco, CA 94105
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-dark/70">
                    <Clock className="w-4 h-4" />
                    <span>Mon–Fri: 9am – 6pm (PST)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map + WORKING Get Directions Button */}
            <div className="rounded-3xl overflow-hidden shadow-sm border">
              <img
                src="https://images.unsplash.com/photo-1587560699334-b3c0c4c4e3e8?q=80&w=1200&auto=format&fit=crop"
                alt="Standard Union Capital Headquarters - San Francisco"
                className="w-full h-64 object-cover"
                loading="lazy"
              />
              <div className="bg-white px-6 py-4 text-xs flex items-center justify-between text-dark/70">
                <span>📍 123 Union Capital Plaza, San Francisco, CA 94105</span>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=123%20Union%20Capital%20Plaza%2C%20San%20Francisco%2C%20CA%2094105"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline flex items-center gap-1"
                >
                  Get directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK LINKS / FAQ TEASER */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-dark">Frequently Asked Questions</h2>
            <p className="text-dark/70 mt-2">Can’t find what you’re looking for? Reach out directly.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { q: "How do I open an account?", a: "Takes less than 3 minutes online." },
              { q: "Is my money safe?", a: "Yes — FDIC insured up to $250,000." },
              { q: "How fast are transfers?", a: "Instant between Standard Union Capital accounts." },
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 rounded-3xl p-6">
                <h4 className="font-semibold text-dark">{item.q}</h4>
                <p className="text-dark/70 text-sm mt-3">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="#"
              className="text-primary font-medium hover:underline flex items-center justify-center gap-2 mx-auto"
            >
              View all FAQs <span className="text-xl leading-none">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-bold">Still have questions?</h2>
          <p className="mt-4 max-w-md mx-auto text-white/80">
            Our friendly banking specialists are standing by to help.
          </p>
          <a
            href="tel:1-800-555-0199"
            className="mt-8 inline-flex items-center justify-center btn-primary bg-white text-primary px-10 py-4 text-lg"
          >
            Call 1-800-555-0199
          </a>
        </div>
      </section>
    </div>
  );
}