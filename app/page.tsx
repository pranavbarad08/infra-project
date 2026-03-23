import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";

/* ── Inline SVG icons ── */
function BuildingIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 22V12h6v10M3 9h18"/></svg>;
}
function BridgeIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 17h18M3 17V9a9 9 0 0 1 18 0v8M9 17V13m6 4v-4"/></svg>;
}
function RoadIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 21 9 3m10 18L15 3M9 3h6M5 21h14M10 12h4"/></svg>;
}
function FactoryIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 20h20M4 20V10l5 4V10l5 4V4l6 6v10"/></svg>;
}
function ConsultIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 3"/></svg>;
}
function EcoIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22V12M12 12C12 7 7 4 2 4c0 5 3 9 10 8M12 12c0-5 5-8 10-8-1 5-4 9-10 8"/></svg>;
}
function CheckIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>;
}

const services = [
  { icon: <BuildingIcon />, title: "Commercial Construction", description: "World-class commercial buildings, office towers, and mixed-use developments built to the highest international standards." },
  { icon: <BridgeIcon />, title: "Civil Engineering", description: "Bridges, flyovers, and large-scale civil infrastructure projects engineered for longevity and safety." },
  { icon: <RoadIcon />, title: "Road & Highway", description: "Expressways, urban roads, and transportation corridors designed for efficiency and durability." },
  { icon: <FactoryIcon />, title: "Industrial Facilities", description: "Manufacturing plants, warehouses, and logistics hubs built to international industrial standards." },
  { icon: <ConsultIcon />, title: "Project Consulting", description: "End-to-end project management, feasibility studies, and strategic infrastructure consulting." },
  { icon: <EcoIcon />, title: "Sustainable Design", description: "Green building solutions and eco-friendly infrastructure meeting LEED and global sustainability benchmarks." },
];

const featuredProjects = [
  { image: "https://picsum.photos/seed/proj1/800/600", title: "Skyline Tower Complex", category: "Commercial", location: "Metro City" },
  { image: "https://picsum.photos/seed/proj2/800/600", title: "Riverside Residences", category: "Residential", location: "Harbor District" },
  { image: "https://picsum.photos/seed/proj3/800/600", title: "Metro Industrial Park", category: "Industrial", location: "East Zone" },
  { image: "https://picsum.photos/seed/proj4/800/600", title: "Grand Central Plaza", category: "Commercial", location: "Downtown" },
  { image: "https://picsum.photos/seed/proj5/800/600", title: "Hillcrest Villas", category: "Residential", location: "North Hills" },
  { image: "https://picsum.photos/seed/proj6/800/600", title: "Harbor Bridge", category: "Civil", location: "Coastal Bay" },
];

const whyUs = [
  { title: "25+ Years Experience", desc: "Decades of delivering landmark projects across the globe." },
  { title: "ISO 9001 Certified", desc: "Quality management systems that guarantee excellence." },
  { title: "500+ Projects Completed", desc: "A proven track record across all infrastructure sectors." },
  { title: "On-Time Delivery", desc: "98% of our projects delivered on schedule and within budget." },
  { title: "Expert Team", desc: "2,000+ skilled engineers, architects, and project managers." },
  { title: "Sustainable Practices", desc: "Committed to green building and environmental responsibility." },
];

const testimonials = [
  { name: "James Harrington", role: "CEO, Harrington Group", quote: "Apex Infrastructure delivered our 40-story headquarters on time and exceeded every quality benchmark. Truly world-class." },
  { name: "Priya Mehta", role: "Director, Metro Development Authority", quote: "Their civil engineering team handled our highway expansion with exceptional precision. We couldn't have asked for a better partner." },
  { name: "Robert Chen", role: "VP Operations, TechZone Corp", quote: "The industrial facility they built for us is state-of-the-art. Professional, reliable, and outstanding quality throughout." },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ── HERO — full screen, Luxhom style ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <Image
          src="https://picsum.photos/seed/hero-infra/1920/1080"
          alt="Infrastructure hero"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        {/* Warm dark gradient — matches Luxhom's charcoal vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A18]/90 via-[#1C1A18]/60 to-[#1C1A18]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18] via-transparent to-[#1C1A18]/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-24">
          {/* Eyebrow — small spaced caps like Luxhom */}
          <div className="flex items-center gap-4 mb-8 animate-fade-in-up">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">
              Premium Infrastructure
            </p>
          </div>

          {/* Large serif display heading — Luxhom style */}
          <h1 className="font-display font-light text-[#EDE8DF] leading-[0.95] mb-8 animate-fade-in-up delay-100"
              style={{ fontSize: "clamp(4rem, 10vw, 9rem)" }}>
            Building
            <br />
            <span className="italic text-[#C8A882]">Excellence</span>
          </h1>

          <p className="text-[#A09890] text-base md:text-lg max-w-md leading-relaxed mb-12 animate-fade-in-up delay-200">
            Where innovation meets timeless craftsmanship — delivering landmark
            infrastructure projects that shape cities and transform communities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
            <Button href="/projects" variant="primary">View Our Projects</Button>
            <Button href="/contact" variant="secondary">Book a Consultation</Button>
          </div>

          {/* Stats row — matches Luxhom bottom stats */}
          <div className="mt-20 pt-10 border-t border-[#3A3530] grid grid-cols-3 gap-8 max-w-lg animate-fade-in-up delay-400">
            {[
              { value: "180+", label: "Projects Delivered" },
              { value: "37+", label: "Industry Awards" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-[#EDE8DF] font-semibold text-3xl">{s.value}</p>
                <p className="text-[#6B6460] text-xs tracking-[0.1em] mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACCENT DIVIDER ── */}
      <div className="bg-[#C8A882] py-5">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "500+", label: "Projects Completed" },
            { value: "25+", label: "Years Experience" },
            { value: "2000+", label: "Team Members" },
            { value: "15+", label: "Countries" },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-display text-[#1C1A18] font-bold text-2xl md:text-3xl">{s.value}</p>
              <p className="text-[#1C1A18]/60 text-xs font-medium tracking-[0.15em] uppercase mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── COMPANY OVERVIEW ── */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative h-[560px] overflow-hidden">
              <Image
                src="https://picsum.photos/seed/about-infra/800/1000"
                alt="About Apex Infrastructure"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Warm overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/40 to-transparent" />
            </div>
            {/* Floating stat badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#C8A882] p-7 text-[#1C1A18]">
              <p className="font-display font-bold text-4xl leading-none">25+</p>
              <p className="text-xs font-medium tracking-[0.15em] uppercase mt-2">Years of Excellence</p>
            </div>
            {/* Decorative border */}
            <div className="absolute -top-4 -left-4 w-32 h-32 border border-[#C8A882]/30 pointer-events-none" />
          </div>

          {/* Text side */}
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Who We Are</p>
            </div>
            <h2 className="font-display font-light text-[#EDE8DF] leading-tight mb-6"
                style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}>
              A Legacy of Building
              <br />
              <span className="italic text-[#C8A882]">the Extraordinary</span>
            </h2>
            <p className="text-[#6B6460] leading-relaxed mb-5 text-sm">
              Apex Infrastructure is a premier construction and engineering firm with over 25 years of experience delivering complex, large-scale projects across residential, commercial, and industrial sectors.
            </p>
            <p className="text-[#6B6460] leading-relaxed mb-10 text-sm">
              From towering skyscrapers to critical civil infrastructure, our team of 2,000+ experts brings precision, innovation, and unwavering commitment to every project we undertake.
            </p>
            <div className="flex flex-col gap-3 mb-10">
              {[
                "ISO 9001:2015 Certified Quality Management",
                "LEED Certified Green Building Practices",
                "Award-winning design and engineering team",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="text-[#C8A882] flex-shrink-0"><CheckIcon /></span>
                  <span className="text-[#A09890] text-sm">{item}</span>
                </div>
              ))}
            </div>
            <Button href="/about" variant="primary">Learn More About Us</Button>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-28 px-6 lg:px-10 bg-[#242220]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <span className="w-8 h-px bg-[#C8A882]" />
                <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">What We Do</p>
              </div>
              <h2 className="font-display font-light text-[#EDE8DF]" style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)" }}>
                Our Services
              </h2>
            </div>
            <Button href="/services" variant="outline">View All Services</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <ServiceCard key={s.title} icon={s.icon} title={s.title} description={s.description} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <span className="w-8 h-px bg-[#C8A882]" />
                <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Our Work</p>
              </div>
              <h2 className="font-display font-light text-[#EDE8DF]" style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)" }}>
                Featured Projects
              </h2>
            </div>
            <Button href="/projects" variant="outline">View All Projects</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-28 px-6 lg:px-10 bg-[#242220]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Why Apex</p>
              <span className="w-8 h-px bg-[#C8A882]" />
            </div>
            <h2 className="font-display font-light text-[#EDE8DF]" style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)" }}>
              Why Choose Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUs.map((item, i) => (
              <div key={item.title} className="flex gap-5 group">
                <div className="flex-shrink-0 w-10 h-10 border border-[#C8A882]/30 flex items-center justify-center text-[#C8A882] font-medium text-xs tracking-widest group-hover:bg-[#C8A882]/10 transition-colors duration-300">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-[#EDE8DF] font-medium mb-2 text-sm tracking-wide">{item.title}</h3>
                  <p className="text-[#6B6460] text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Client Voices</p>
              <span className="w-8 h-px bg-[#C8A882]" />
            </div>
            <h2 className="font-display font-light text-[#EDE8DF]" style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)" }}>
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="p-8 border border-[#3A3530] bg-[#252220] relative group hover:border-[#C8A882]/40 transition-colors duration-300">
                {/* Large quote mark */}
                <span className="absolute top-5 right-7 font-display text-[#C8A882]/15 text-8xl leading-none select-none">&ldquo;</span>
                <p className="text-[#A09890] text-sm leading-relaxed mb-8 relative z-10 italic font-display text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4 border-t border-[#3A3530] pt-6">
                  <div className="w-10 h-10 bg-[#C8A882] flex items-center justify-center text-[#1C1A18] font-bold text-sm flex-shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-[#EDE8DF] font-medium text-sm">{t.name}</p>
                    <p className="text-[#6B6460] text-xs mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative py-28 px-6 lg:px-10 overflow-hidden">
        <Image
          src="https://picsum.photos/seed/cta-infra/1920/600"
          alt="CTA background"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#1C1A18]/88" />
        {/* Decorative lines */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#C8A882]" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Start Your Project</p>
            <span className="w-8 h-px bg-[#C8A882]" />
          </div>
          <h2 className="font-display font-light text-[#EDE8DF] mb-6" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
            Ready to Build Something
            <br />
            <span className="italic text-[#C8A882]">Extraordinary?</span>
          </h2>
          <p className="text-[#6B6460] mb-10 leading-relaxed text-sm max-w-xl mx-auto">
            Contact our team today for a free consultation and project estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="primary">Get a Free Quote</Button>
            <Button href="/showcase" variant="secondary">View Showcase</Button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
