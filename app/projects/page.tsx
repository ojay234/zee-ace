"use client";
import  { useState } from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data";

type ProjectFilter = "All" | "Completed" | "Ongoing" | "Upcoming";

const ProjectsPage = () => {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.status === filter);

  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      {/* Header Section */}
      <section className="bg-white py-12 md:py-24 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-brand-indigo mb-6 font-serif tracking-tight">
              Abuja Portfolio
            </h1>
            <p className="text-slate-500 text-lg md:text-xl font-light leading-relaxed">
              Discover our exclusive collection of luxury residences and
              commercial landmarks across Nigeria's capital city.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mt-12 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            <div className="flex items-center space-x-3 min-w-max">
              {(
                ["All", "Completed", "Ongoing", "Upcoming"] as ProjectFilter[]
              ).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-8 py-3 rounded-2xl font-bold text-xs tracking-widest uppercase transition-all duration-300 border ${
                    filter === f
                      ? "bg-brand-indigo text-white border-brand-indigo shadow-lg"
                      : "bg-white text-slate-500 border-slate-200 hover:border-brand-amber hover:text-brand-amber"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 group border border-slate-100 flex flex-col h-full"
              >
                {/* Image Container */}
                <div className="relative h-64 md:h-72 lg:h-80 overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="object-cover group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                    <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-brand-indigo shadow-sm uppercase tracking-widest">
                      {project.type}
                    </span>
                    <span
                      className={`px-4 py-1.5 rounded-full text-[10px] font-bold text-white shadow-lg uppercase ${
                        project.status === "Completed"
                          ? "bg-green-500"
                          : "bg-brand-amber"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center text-brand-amber text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                    <MapPin className="w-4 h-4 mr-2" />
                    {project.location}
                  </div>
                  <h3 className="text-2xl font-bold text-brand-indigo mb-4 group-hover:text-brand-amber transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow font-light">
                    {project.description}
                  </p>

                  {/* Pricing and Action */}
                  <div className="pt-8 border-t border-slate-50 flex justify-between items-center mt-auto">
                    <div>
                      <div className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1">
                        Starting Investment
                      </div>
                      <div className="text-xl font-black text-brand-indigo font-serif">
                        {project.price || "Contact Sales"}
                      </div>
                    </div>
                    <button className="bg-indigo-50 text-brand-indigo w-12 h-12 rounded-full flex items-center justify-center hover:bg-brand-amber hover:text-white transition-all transform group-hover:rotate-12">
                      <ArrowUpRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-32 bg-white rounded-[3rem] shadow-sm border border-slate-100 animate-fade-in">
              <div className="text-7xl mb-6">🏙️</div>
              <h3 className="text-3xl font-bold text-brand-indigo font-serif">
                Expanding our Horizons
              </h3>
              <p className="text-slate-500 mt-4 max-w-sm mx-auto font-light leading-relaxed">
                We are currently scouting prime locations in Abuja. New projects
                in this category will be announced shortly.
              </p>
              <button
                onClick={() => setFilter("All")}
                className="mt-8 text-brand-amber font-bold uppercase tracking-widest text-xs hover:underline"
              >
                View Active Portfolios
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Trust & Transparency Section */}
      <section className="bg-brand-indigo py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-amber/10 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-xs font-bold text-brand-amber uppercase tracking-[0.4em] mb-16">
            Invest with Confidence
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
            {[
              {
                title: "Full Documentation",
                desc: "Every property comes with a valid Certificate of Occupancy and verifiable titles.",
              },
              {
                title: "Prime Urban Access",
                desc: "All our estates are situated in high-growth districts with modern infrastructure.",
              },
              {
                title: "Architectural Genius",
                desc: "We collaborate with award-winning architects to ensure timeless aesthetics.",
              },
            ].map((feature, i) => (
              <div key={i} className="space-y-4 group">
                <h4 className="text-white font-bold text-xl font-serif italic group-hover:text-brand-amber transition-colors">
                  {feature.title}
                </h4>
                <p className="text-indigo-200 text-sm font-light leading-relaxed px-4">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
