import React from "react";
import Image from "next/image";
import { TEAM } from "@/data";

const AboutPage = () => {
  return (
    <div className="pt-20">
      {/* Banner */}
      <section className="relative py-24 bg-brand-indigo overflow-hidden">
        {/* Decorative background element for v4 flare */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-amber/10 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-serif animate-fade-in">
            About Zee Ace Global
          </h1>
          <p className="text-indigo-200 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Building excellence and fostering sustainable urban growth in
            Nigeria's capital city.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="relative h-[500px] w-full overflow-hidden rounded-3xl shadow-2xl z-10">
                <img
                  src="https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80&w=800"
                  alt="Modern Office"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* V4 dynamic color usage */}
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-amber rounded-3xl -z-0" />
            </div>

            <div>
              <h2 className="text-brand-amber font-bold uppercase tracking-[0.2em] text-sm mb-4">
                Our Journey
              </h2>
              <h3 className="text-3xl md:text-5xl font-bold text-brand-indigo font-serif mb-8 leading-tight">
                Setting New Standards in Abuja Real Estate
              </h3>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Zee Ace Global Limited was founded with a clear objective: to
                  bridge the gap between architectural innovation and luxury
                  living. Based in Abuja, we have grown from a boutique firm to
                  a leading real estate developer known for precision and
                  quality.
                </p>
                <p>
                  Our team consists of seasoned engineers, creative architects,
                  and financial experts who work in harmony to deliver projects
                  that are not only aesthetically pleasing but also financially
                  sound investments.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
                <div className="border-l-4 border-brand-amber pl-6">
                  <h4 className="text-xl font-bold text-brand-indigo mb-2">
                    Our Mission
                  </h4>
                  <p className="text-sm text-slate-500 font-light">
                    To create sustainable, high-quality living environments
                    through innovative engineering and client-centric designs.
                  </p>
                </div>
                <div className="border-l-4 border-brand-amber pl-6">
                  <h4 className="text-xl font-bold text-brand-indigo mb-2">
                    Our Vision
                  </h4>
                  <p className="text-sm text-slate-500 font-light">
                    To be the most trusted and iconic real estate brand in West
                    Africa, synonymous with excellence and luxury.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-amber font-bold uppercase tracking-[0.2em] text-sm mb-4">
              Why Us
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-brand-indigo font-serif">
              Our Core Values
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                title: "Integrity",
                desc: "Transparent dealings and ethical practices in every project.",
              },
              {
                title: "Innovation",
                desc: "Pushing the boundaries of design and construction technology.",
              },
              {
                title: "Quality",
                desc: "Uncompromising attention to detail from foundation to finish.",
              },
              {
                title: "Community",
                desc: "Building environments that foster belonging and security.",
              },
            ].map((v, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <h4 className="text-lg font-bold text-brand-amber mb-4 uppercase tracking-widest">
                  {v.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-amber font-bold uppercase tracking-[0.2em] text-sm mb-4">
              Our Workforce
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-brand-indigo font-serif">
              The Minds Behind Zee Ace
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
            {TEAM.map((member) => (
              <div key={member.id} className="group">
                <div className="relative mb-6 overflow-hidden rounded-2xl aspect-square bg-slate-100">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                  {/* Bio Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-indigo via-brand-indigo/60 to-transparent p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="text-white text-sm italic font-light leading-relaxed">
                      &ldquo;{member.bio}&rdquo;
                    </p>
                  </div>
                </div>
                <h4 className="text-2xl font-bold text-brand-indigo">
                  {member.name}
                </h4>
                <p className="text-brand-amber font-semibold uppercase text-xs tracking-widest mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
