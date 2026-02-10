"use client"
import Link from "next/link";
import { NAV_LINKS } from "@/data";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="text-2xl font-bold font-serif text-white">
              ZEE ACE
              <span className="text-brand-amber text-xs block tracking-widest font-sans font-normal uppercase mt-1">
                Global Limited
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              The benchmark for luxury and reliability in the Abuja real estate
              landscape. We don't just build houses; we curate experiences.
            </p>
            <div className="flex space-x-4">
              {["facebook", "instagram", "twitter", "linkedin"].map(
                (social) => (
                  <a
                    key={social}
                    href={`https://${social}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-brand-amber hover:border-brand-amber hover:text-white transition-all group"
                  >
                    <span className="sr-only">{social}</span>
                    {/* Placeholder for social icons - you can replace with lucide-react icons */}
                    <div className="w-5 h-5 bg-slate-400 group-hover:bg-white rounded-sm transition-colors" />
                  </a>
                ),
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">
              Navigation
            </h4>
            <ul className="space-y-4 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="hover:text-brand-amber transition-colors inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-xs">
              Our Services
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-amber transition-colors"
                >
                  Property Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-amber transition-colors"
                >
                  Estate Management
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-amber transition-colors"
                >
                  Land Sales
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-brand-amber transition-colors"
                >
                  Consultancy
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
              Newsletter
            </h4>
            <p className="text-xs mb-4">
              Get the latest property updates from Abuja.
            </p>
            <form
              className="flex flex-col space-y-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email Address"
                className="bg-slate-800 border-none rounded-xl px-4 py-3 text-xs text-white outline-none focus:ring-1 focus:ring-brand-amber placeholder:text-slate-500"
              />
              <button className="bg-brand-amber text-white py-3 rounded-xl text-xs font-bold hover:bg-amber-600 transition-colors uppercase tracking-widest">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs uppercase tracking-widest">
          <p>
            &copy; {new Date().getFullYear()} Zee Ace Global Limited. All Rights
            Reserved.
          </p>
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
