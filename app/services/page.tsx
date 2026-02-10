"use client";

import React from "react";
import Link from "next/link";
import { Phone, Check, ChevronRight } from "lucide-react";
import { SERVICES } from "@/data";

const ServicesPage = () => {
  return (
    <div className="pt-20 font-sans">
      {/* Hero Section */}
      <section className="bg-brand-indigo py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-serif">
            Premier Services
          </h1>
          <p className="text-indigo-200 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Delivering tailored real estate solutions for individuals, corporate
            bodies, and investors.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-15">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
            alt="Real Estate Architecture"
            className="object-cover"
          />
        </div>
        {/* V4 Decorative Blur */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-amber/10 rounded-full blur-[120px]" />
      </section>

      {/* Services List Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 gap-24 md:gap-32">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${
                  idx % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Text Content */}
                <div className="flex-1 space-y-8">
                  <div className="bg-amber-50 p-6 rounded-2xl w-20 h-20 flex items-center justify-center text-brand-amber shadow-sm">
                    {/* Render service.icon if it's a component, otherwise a fallback */}
                    {React.isValidElement(service.icon) ? (
                      service.icon
                    ) : (
                      <Check className="w-8 h-8" />
                    )}
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-brand-indigo font-serif leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-slate-600 text-lg leading-relaxed font-light">
                      {service.description} Our approach is rooted in
                      understanding the unique Abuja terrain, ensuring that
                      every project is environmentally conscious and legally
                      sound.
                    </p>
                  </div>

                  {/* Checklist */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Tailored Client Consultations",
                      "Risk Assessment & Market Analysis",
                      "Innovative Design & Engineering",
                      "Long-term Support",
                    ].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center text-brand-indigo font-semibold text-sm"
                      >
                        <div className="bg-brand-amber/10 p-1 rounded-full mr-3">
                          <Check
                            className="w-3.5 h-3.5 text-brand-amber"
                            strokeWidth={3}
                          />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center bg-brand-indigo text-white px-10 py-4 rounded-full font-bold hover:bg-brand-amber transition-all shadow-lg group active:scale-95"
                  >
                    INQUIRE ABOUT THIS SERVICE
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Image Container */}
                <div className="flex-1 w-full h-[400px] md:h-[600px] relative group">
                  <div className="absolute inset-0 bg-brand-indigo rounded-3xl translate-x-4 translate-y-4 -z-10 opacity-5 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
                  <img
                    src={`https://picsum.photos/seed/${service.id}/800/1000`}
                    alt={service.title}
                    className="object-cover rounded-3xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <h3 className="text-3xl md:text-4xl font-bold text-brand-indigo font-serif uppercase tracking-widest leading-tight">
            Want to discuss a{" "}
            <span className="text-brand-amber">specific project?</span>
          </h3>
          <p className="text-slate-600 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Whether you are building from scratch or looking for asset
            management, we have the expertise you need to thrive in the Abuja
            market.
          </p>
          <div className="flex justify-center">
            <a
              href="tel:+2348012345678"
              className="bg-brand-amber text-white px-12 py-5 rounded-full font-bold flex items-center hover:bg-amber-600 transition-all shadow-xl hover:-translate-y-1 active:scale-95"
            >
              <Phone className="w-5 h-5 mr-3" fill="currentColor" />
              CALL SALES TEAM
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
