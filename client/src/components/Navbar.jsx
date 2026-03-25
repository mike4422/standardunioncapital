import { useState } from "react";
import { Link } from "react-router-dom";
// If you use auth state, you can import useAuth and conditionally hide "Open Account"
// import { useAuth } from "../store/auth";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [siOpen, setSiOpen] = useState(false); // Savings & Investments dropdown (desktop)
  // const { user } = useAuth(); // optional

  const navItems = (
    <>
      <Link to="/about" className="hover:text-primary">About</Link>
      <Link to="/why-us" className="hover:text-primary">Why Choose Us</Link>
      <Link to="/contact" className="hover:text-primary">Get In Touch</Link>

      {/* Savings & Investments dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setSiOpen(true)}
        onMouseLeave={() => setSiOpen(false)}
      >
        <button
          type="button"
          className="hover:text-primary inline-flex items-center gap-1"
          onClick={() => setSiOpen((v) => !v)} // supports tap on mobile
        >
          Saving & Investments
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 10.21l3.71-2.98a.75.75 0 111.04 1.08l-4.24 3.4a.75.75 0 01-.94 0L5.21 8.31a.75.75 0 01.02-1.1z"/></svg>
        </button>
        {/* Desktop dropdown */}
        <div
          className={`absolute left-0 mt-2 w-56 rounded-xl bg-white shadow transition-all ${
            siOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <div className="py-2 text-sm">
            <Link to="/savings" className="block px-4 py-2 hover:bg-light">Saving & Investments</Link>
            <Link to="/funds" className="block px-4 py-2 hover:bg-light">Investment funds</Link>
            <Link to="/home-loan" className="block px-4 py-2 hover:bg-light">Home Loan</Link>
          </div>
        </div>
      </div>

      {/* ONLINE BANKING button */}
      <Link
        to="/login"
        className="px-4 py-2 rounded-xl border font-medium hover:bg-light"
      >
        ONLINE BANKING
      </Link>

      {/* Open Account CTA (renamed from Sign up). 
          If you use auth, you could hide this when user is logged in. */}
      <Link
        to="/signup"
        className="btn-primary"
      >
        Open Account
      </Link>
    </>
  );

  return (
    <header className="bg-white/90 backdrop-blur sticky top-0 z-50 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-primary font-semibold text-xl">
          Standard Union Capital
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5">
          {navItems}
        </nav>

        {/* Mobile toggler */}
        <button
          className="md:hidden p-2 rounded-xl border"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
      </div>

      {/* Mobile sheet */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
            <Link to="/about" onClick={() => setMobileOpen(false)} className="hover:text-primary">About</Link>
            <Link to="/why-us" onClick={() => setMobileOpen(false)} className="hover:text-primary">Why Choose Us</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="hover:text-primary">Get In Touch</Link>

            {/* Mobile dropdown group */}
            <details className="group">
              <summary className="cursor-pointer list-none flex items-center justify-between">
                <span>Saving & Investments</span>
                <svg className="w-4 h-4 transition-transform group-open:rotate-180" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 10.21l3.71-2.98a.75.75 0 111.04 1.08l-4.24 3.4a.75.75 0 01-.94 0L5.21 8.31a.75.75 0 01.02-1.1z"/></svg>
              </summary>
              <div className="mt-2 pl-3 flex flex-col text-sm">
                <Link to="/savings" onClick={() => setMobileOpen(false)} className="py-1 hover:text-primary">Saving & Investments</Link>
                <Link to="/funds" onClick={() => setMobileOpen(false)} className="py-1 hover:text-primary">Investment funds</Link>
                <Link to="/home-loan" onClick={() => setMobileOpen(false)} className="py-1 hover:text-primary">Home Loan</Link>
              </div>
            </details>

            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2 rounded-xl border font-medium hover:bg-light"
            >
              ONLINE BANKING
            </Link>

            <Link
              to="/signup"
              onClick={() => setMobileOpen(false)}
              className="btn-primary text-center"
            >
              Open Account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
