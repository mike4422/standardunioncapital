export default function FooterSection() {
  return (
    <footer className="w-full bg-[#22303B] text-white py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-7 gap-10">
        {/* Column 1 - Logo and About */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Standard Union Capital</h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            At Standard Union Capital, we are dedicated to providing reliable banking
            solutions that empower individuals and businesses to thrive. Our mission is
            to deliver financial services with trust, innovation, and excellence.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="md:col-span-1">
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#services" className="hover:text-white transition">Services</a></li>
            <li><a href="#loans" className="hover:text-white transition">Loans</a></li>
            <li><a href="#about" className="hover:text-white transition">About Us</a></li>
            <li><a href="#who-we-are" className="hover:text-white transition">Who We Are</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
            <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
          </ul>
        </div>

        {/* Column 3 - Resources */}
        <div className="md:col-span-1">
          <h3 className="text-lg font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><a href="#business-banking" className="hover:text-white transition">Business Banking</a></li>
            <li><a href="#mobile-banking" className="hover:text-white transition">Mobile Banking</a></li>
            <li><a href="#online-banking" className="hover:text-white transition">Online Banking</a></li>
            <li><a href="#investment-services" className="hover:text-white transition">Investment Services</a></li>
            <li><a href="#blog" className="hover:text-white transition">Blog</a></li>
            <li><a href="#privacy" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#terms" className="hover:text-white transition">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Column 4 - Newsletter (larger) */}
        <div className="md:col-span-3">
          <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
          <p className="text-gray-300 text-sm mb-4">
            Stay updated with our latest updates & release.
          </p>
          <form className="flex items-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-l-lg text-gray-900 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#005F9E] px-5 py-3 rounded-r-lg font-semibold hover:bg-[#00497A] transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="mt-12 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Powered Standard Union Capital. All rights reserved.
      </div>
    </footer>
  );
}
