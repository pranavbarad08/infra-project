import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  { image: "https://picsum.photos/seed/proj1/800/600", title: "Skyline Tower Complex", category: "Commercial", location: "Metro City", year: "2023", value: "$480M" },
  { image: "https://picsum.photos/seed/proj2/800/600", title: "Riverside Residences", category: "Residential", location: "Harbor District", year: "2022", value: "$120M" },
  { image: "https://picsum.photos/seed/proj3/800/600", title: "Metro Industrial Park", category: "Industrial", location: "East Zone", year: "2023", value: "$95M" },
  { image: "https://picsum.photos/seed/proj4/800/600", title: "Grand Central Plaza", category: "Commercial", location: "Downtown", year: "2021", value: "$310M" },
  { image: "https://picsum.photos/seed/proj5/800/600", title: "Hillcrest Villas", category: "Residential", location: "North Hills", year: "2022", value: "$75M" },
  { image: "https://picsum.photos/seed/proj6/800/600", title: "Harbor Bridge", category: "Civil", location: "Coastal Bay", year: "2020", value: "$220M" },
  { image: "https://picsum.photos/seed/proj7/800/600", title: "TechZone Manufacturing Hub", category: "Industrial", location: "Tech Corridor", year: "2023", value: "$145M" },
  { image: "https://picsum.photos/seed/proj8/800/600", title: "Greenfield Estates", category: "Residential", location: "Greenfield", year: "2021", value: "$88M" },
  { image: "https://picsum.photos/seed/proj9/800/600", title: "Northern Expressway", category: "Civil", location: "Northern Region", year: "2022", value: "$560M" },
];

const featured = projects[0];

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      {/* PAGE HERO */}
      <section className="relative pt-44 pb-28 px-6 lg:px-10 overflow-hidden">
        <Image src="https://picsum.photos/seed/projects-hero/1920/700" alt="Projects hero" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A18]/90 via-[#1C1A18]/70 to-[#1C1A18]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18] via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Our Portfolio</p>
          </div>
          <h1 className="font-display font-light text-[#EDE8DF] max-w-xl leading-tight"
              style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
            Our
            <br />
            <span className="italic text-[#C8A882]">Projects</span>
          </h1>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Featured Project</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 border border-[#3A3530]">
            <div className="relative h-80 lg:h-auto min-h-[420px] overflow-hidden">
              <Image src={featured.image} alt={featured.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-[#1C1A18]/30" />
            </div>
            <div className="p-10 lg:p-14 bg-[#252220] flex flex-col justify-center">
              <span className="inline-block px-3 py-1 bg-[#C8A882] text-[#1C1A18] text-xs font-medium tracking-[0.15em] uppercase mb-6 self-start">
                {featured.category}
              </span>
              <h2 className="font-display font-light text-[#EDE8DF] mb-4 leading-tight"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>
                {featured.title}
              </h2>
              <p className="text-[#6B6460] leading-relaxed mb-8 text-sm">
                A landmark 52-story mixed-use development featuring premium office space, luxury residences, and world-class retail — redefining the city skyline and setting a new benchmark for urban development.
              </p>
              <div className="grid grid-cols-3 gap-6 border-t border-[#3A3530] pt-8">
                {[
                  { label: "Location", value: featured.location },
                  { label: "Completed", value: featured.year },
                  { label: "Value", value: featured.value },
                ].map((d) => (
                  <div key={d.label}>
                    <p className="text-[#C8A882] text-xs font-medium tracking-[0.15em] uppercase mb-1">{d.label}</p>
                    <p className="text-[#EDE8DF] font-medium text-sm">{d.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL PROJECTS */}
      <section className="pb-28 px-6 lg:px-10 bg-[#242220] pt-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <span className="w-8 h-px bg-[#C8A882]" />
                <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">All Work</p>
              </div>
              <h2 className="font-display font-light text-[#EDE8DF]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
                All Projects
              </h2>
            </div>
            <p className="text-[#4A4540] text-sm hidden md:block">{projects.length} projects</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p) => (
              <ProjectCard key={p.title} image={p.image} title={p.title} category={p.category} location={p.location} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
