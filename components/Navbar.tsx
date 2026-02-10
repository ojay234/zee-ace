"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isSolid = scrolled || pathname !== "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? "bg-white shadow-lg py-2 md:py-3" : "bg-transparent py-4 md:py-6"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2 group">
            <div
              className={`transition-colors duration-300 ${isSolid ? "text-brand-indigo" : "text-white"}`}
            >
              <span className="text-xl md:text-2xl font-bold font-serif tracking-tight">
                ZEE ACE
              </span>
              <span className="text-[10px] md:text-xs block tracking-[0.2em] font-sans font-medium text-brand-amber uppercase">
                Global Limited
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-brand-amber relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-amber after:transition-all hover:after:w-full ${
                  pathname === link.path
                    ? "text-brand-amber after:w-full"
                    : isSolid
                      ? "text-slate-700"
                      : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-brand-amber text-white px-7 py-2.5 rounded-full font-bold text-xs tracking-widest hover:bg-amber-600 transition-all transform hover:-translate-y-1 shadow-md hover:shadow-xl"
            >
              CONSULT NOW
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 transition-all duration-300 ${scrolled || isOpen ? "bg-slate-900" : "bg-white"} ${isOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`w-full h-0.5 transition-all duration-300 ${scrolled || isOpen ? "bg-slate-900" : "bg-white"} ${isOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`w-full h-0.5 transition-all duration-300 ${scrolled || isOpen ? "bg-slate-900" : "bg-white"} ${isOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-[60] lg:hidden transition-all duration-500 ease-in-out ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-6 border-b">
            <div className="text-brand-indigo">
              <span className="text-xl font-bold font-serif">ZEE ACE</span>
              <span className="text-[10px] block tracking-widest text-brand-amber uppercase">
                Global Limited
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-slate-900"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6 18L18 6M6 6l12 12" strokeWidth={2} />
              </svg>
            </button>
          </div>
          <div className="flex-grow flex flex-col items-center justify-center space-y-8 px-6 py-12">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-3xl font-serif font-bold transition-colors ${pathname === link.path ? "text-brand-amber" : "text-brand-indigo"}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full max-w-xs bg-brand-amber text-white text-center py-5 rounded-2xl font-bold text-xl shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
