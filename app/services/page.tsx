import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";

function BuildingIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 22V12h6v10M3 9h18"/></svg>; }
function BridgeIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 17h18M3 17V9a9 9 0 0 1 18 0v8M9 17V13m6 4v-4"/></svg>; }
function RoadIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 21 9 3m10 18L15 3M9 3h6M5 21h14M10 12h4"/></svg>; }
function FactoryIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 20h20M4 20V10l5 4V10l5 4V4l6 6v10"/></svg>; }
function ConsultIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3"/></svg>; }
function EcoIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22V12M12 12C12 7 7 4 2 4c0 5 3 9 10 8M12 12c0-5 5-8 10-8-1 5-4 9-10 8"/></svg>; }
function HomeIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>; }
function WaterIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2C6 9 4 13 4 16a8 8 0 0 0 16 0c0-3-2-7-8-14z"/></svg>; }
function PowerIcon() { return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>; }

const allServices = [
  { icon: <BuildingIcon />, title: "Commercial Construction", description: "World-class commercial buildings, office towers, and mixed-use developments built to the highest international standards." },
  { icon: <HomeIcon />, title: "Residential Development", description: "Premium residential communities, luxury apartments, and affordable housing projects designed for modern living." },
  { icon: <BridgeIcon />, title: "Civil Engineering", description: "Bridges, flyovers, tunnels, and large-scale civil infrastructure projects engineered for longevity and safety." },
  { icon: <RoadIcon />, title: "Road & Highway", description: "Expressways, urban roads, and transportation corridors designed for efficiency, safety, and durability." },
  { icon: <FactoryIcon />, title: "Industrial Facilities", description: "Manufacturing plants, warehouses, and logistics hubs built to international industrial and safety standards." },
  { icon: <WaterIcon />, title: "Water Infrastructure", description: "Dams, water treatment plants, pipelines, and irrigation systems for sustainable water management." },
  { icon: <PowerIcon />, title: "Energy Infrastructure", description: "Power plants, substations, and renewable energy facilities supporting the global energy transition." },
  { icon: <ConsultIcon />, title: "Project Consulting", description: "End-to-end project management, feasibility studies, and strategic infrastructure consulting services." },
  { icon: <EcoIcon />, title: "Sustainable Design", description: "Green building solutions and eco-friendly infrastructure that meets LEED and global sustainability benchmarks." },
];

const process = [
  { step: "01", title: "Consultation", desc: "We begin with a thorough understanding of your vision, requirements, and constraints." },
  { step: "02", title: "Planning & Design", desc: "Our engineers and architects develop detailed plans, designs, and feasibility assessments." },
  { step: "03", title: "Approval & Permits", desc: "We handle all regulatory approvals, permits, and compliance requirements on your behalf." },
  { step: "04", title: "Construction", desc: "Our expert teams execute the project with precision, safety, and quality at every stage." },
  { step: "05", title: "Quality Control", desc: "Rigorous inspections and testing ensure every element meets our exacting standards." },
  { step: "06", title: "Handover", desc: "We deliver a fully completed, documented project and provide ongoing support." },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      {/* PAGE HERO */}
      <section className="relative pt-44 pb-28 px-6 lg:px-10 overflow-hidden">
        <Image src="https://picsum.photos/seed/services-hero/1920/700" alt="Services hero" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A18]/90 via-[#1C1A18]/70 to-[#1C1A18]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18] via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">What We Offer</p>
          </div>
          <h1 className="font-display font-light text-[#EDE8DF] max-w-xl leading-tight"
              style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
            Our
            <br />
            <span className="italic text-[#C8A882]">Services</span>
          </h1>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Full Spectrum</p>
              <span className="w-8 h-px bg-[#C8A882]" />
            </div>
            <h2 className="font-display font-light text-[#EDE8DF] mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              End-to-End Infrastructure Solutions
            </h2>
            <p className="text-[#6B6460] max-w-xl mx-auto text-sm leading-relaxed">
              From initial concept to final handover, we provide comprehensive services across every sector of the built environment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {allServices.map((s) => (
              <ServiceCard key={s.title} icon={s.icon} title={s.title} description={s.description} />
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-28 px-6 lg:px-10 bg-[#242220]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">How We Work</p>
              <span className="w-8 h-px bg-[#C8A882]" />
            </div>
            <h2 className="font-display font-light text-[#EDE8DF]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Our Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((p) => (
              <div key={p.step} className="relative p-8 border border-[#3A3530] bg-[#252220] hover:border-[#C8A882]/40 transition-colors duration-300 overflow-hidden group">
                <div className="absolute top-0 left-0 w-0 h-px bg-[#C8A882] group-hover:w-full transition-all duration-500" />
                <span className="font-display text-[#C8A882]/10 font-bold text-7xl absolute top-2 right-4 leading-none select-none">{p.step}</span>
                <span className="text-[#C8A882] font-medium text-xs tracking-[0.2em]">{p.step}</span>
                <h3 className="font-display text-[#EDE8DF] font-semibold text-xl mt-3 mb-3">{p.title}</h3>
                <p className="text-[#6B6460] text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 lg:px-10 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Get Started</p>
            <span className="w-8 h-px bg-[#C8A882]" />
          </div>
          <h2 className="font-display font-light text-[#EDE8DF] mb-6" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Have a Project in Mind?
          </h2>
          <p className="text-[#6B6460] mb-10 leading-relaxed text-sm">
            Tell us about your project and our team will get back to you within 24 hours with a tailored proposal.
          </p>
          <Button href="/contact" variant="primary">Request a Consultation</Button>
        </div>
      </section>

      <Footer />
    </>
  );
}
