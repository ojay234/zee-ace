import Link from "next/link";
import { PROJECTS } from "@/data";

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="relative overflow-x-hidden bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] md:h-screen flex items-center justify-center py-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1549517045-bc93de075e53?auto=format&fit=crop&q=80&w=2000"
            alt="Abuja Luxury Skyline"
            className="w-full h-full object-cover animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/40 to-slate-950/80" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-12 md:mt-0">
          <span className="inline-block text-amber-500 font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-6 animate-fade-in">
            Established Excellence
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 font-serif leading-[1.1]">
            Luxury Living in <br className="hidden md:block" />
            <span className="text-amber-500 italic">{`Abuja's`}</span> Finest
          </h1>
          <p className="text-base md:text-xl text-slate-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed px-4">
            Zee Ace Global Limited creates iconic living spaces that blend
            modern innovation with West African sophistication.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6">
            <Link
              href="/projects"
              className="w-full sm:w-auto bg-amber-500 text-white px-10 py-5 rounded-full font-bold text-sm tracking-widest hover:bg-amber-600 transition-all transform hover:scale-105 shadow-xl text-center"
            >
              EXPLORE ESTATES
            </Link>
            <Link
              href="/about"
              className="w-full sm:w-auto backdrop-blur-md border border-white/30 text-white px-10 py-5 rounded-full font-bold text-sm tracking-widest hover:bg-white hover:text-indigo-950 transition-all shadow-lg text-center"
            >
              OUR HERITAGE
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-12 md:py-16 relative -mt-10 md:-mt-20 z-20 max-w-6xl mx-auto rounded-[2.5rem] shadow-2xl px-6 md:px-12 mx-4 sm:mx-8 xl:mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 md:gap-8">
          {[
            { label: "Years Experience", val: "15+" },
            { label: "Properties Built", val: "250+" },
            { label: "Total Acreage", val: "1.2k" },
            { label: "Awards Won", val: "12" },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-3xl md:text-4xl font-black text-indigo-950 mb-1 group-hover:text-amber-500 transition-colors">
                {stat.val}
              </div>
              <div className="text-[10px] md:text-xs text-slate-400 uppercase tracking-widest font-bold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 md:py-32 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8 text-center md:text-left">
            <div>
              <h2 className="text-xs font-bold text-amber-500 uppercase tracking-[0.4em] mb-4">
                Prime Developments
              </h2>
              <h3 className="text-3xl md:text-5xl font-bold text-indigo-950 font-serif">
                Featured Abuja Portfolios
              </h3>
            </div>
            <Link
              href="/projects"
              className="bg-indigo-950 text-white px-8 py-4 rounded-full text-xs font-bold tracking-widest hover:bg-amber-500 transition-all shadow-lg"
            >
              VIEW ALL LISTINGS
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <div className="group flex flex-col h-full bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute top-6 left-6">
          <span className="bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-black text-indigo-950 shadow-sm uppercase">
            {project.location}
          </span>
        </div>
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <h4 className="text-xl md:text-2xl font-bold text-indigo-950 mb-3">
          {project.title}
        </h4>
        <p className="text-sm text-slate-500 mb-8 line-clamp-2">
          {project.description}
        </p>
        <div className="pt-6 border-t border-slate-50 flex justify-between items-center mt-auto">
          <div className="text-lg font-black text-indigo-900">
            {project.price}
          </div>
          <Link
            href="/contact"
            className="w-10 h-10 bg-indigo-50 text-indigo-900 rounded-full flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all"
          >
            →
          </Link>
        </div>
      </div>
    </div>
  );
}
