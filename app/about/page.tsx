import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

const team = [
  { name: "Marcus Webb", role: "CEO & Founder", image: "https://picsum.photos/seed/team1/400/500" },
  { name: "Sophia Reyes", role: "Chief Engineer", image: "https://picsum.photos/seed/team2/400/500" },
  { name: "David Okafor", role: "Head of Design", image: "https://picsum.photos/seed/team3/400/500" },
  { name: "Lena Fischer", role: "Project Director", image: "https://picsum.photos/seed/team4/400/500" },
];

const milestones = [
  { year: "1999", event: "Apex Infrastructure founded with a team of 12 engineers." },
  { year: "2004", event: "Completed first major commercial tower — the Meridian Center." },
  { year: "2010", event: "Expanded into civil infrastructure; delivered 3 major highway projects." },
  { year: "2015", event: "Achieved ISO 9001 certification and LEED Gold status." },
  { year: "2019", event: "Crossed 400 completed projects milestone across 15 countries." },
  { year: "2024", event: "Launched sustainable infrastructure division with net-zero commitment." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* PAGE HERO */}
      <section className="relative pt-44 pb-28 px-6 lg:px-10 overflow-hidden">
        <Image src="https://picsum.photos/seed/about-hero/1920/700" alt="About hero" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A18]/90 via-[#1C1A18]/70 to-[#1C1A18]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18] via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Our Story</p>
          </div>
          <h1 className="font-display font-light text-[#EDE8DF] max-w-2xl leading-tight"
              style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
            About
            <br />
            <span className="italic text-[#C8A882]">Apex Infrastructure</span>
          </h1>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="relative h-[500px] overflow-hidden">
              <Image src="https://picsum.photos/seed/mission/800/900" alt="Our mission" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/40 to-transparent" />
            </div>
            <div className="absolute -top-4 -left-4 w-28 h-28 border border-[#C8A882]/25 pointer-events-none" />
          </div>
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Our Mission</p>
            </div>
            <h2 className="font-display font-light text-[#EDE8DF] mb-6 leading-tight"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Engineering a Better World,
              <br />
              <span className="italic text-[#C8A882]">One Project at a Time</span>
            </h2>
            <p className="text-[#6B6460] leading-relaxed mb-5 text-sm">
              Founded in 1999, Apex Infrastructure has grown from a small engineering consultancy into one of the most respected infrastructure companies in the world. Our mission is simple: deliver projects that stand the test of time.
            </p>
            <p className="text-[#6B6460] leading-relaxed mb-10 text-sm">
              We combine cutting-edge technology with decades of hands-on expertise to tackle the most complex infrastructure challenges — always on time, always within budget, always to the highest standard.
            </p>
            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { value: "500+", label: "Projects" },
                { value: "25+", label: "Years" },
                { value: "15+", label: "Countries" },
                { value: "2000+", label: "Employees" },
              ].map((s) => (
                <div key={s.label} className="border-l border-[#C8A882] pl-4">
                  <p className="font-display text-[#C8A882] font-semibold text-3xl">{s.value}</p>
                  <p className="text-[#6B6460] text-xs tracking-[0.15em] uppercase mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            <Button href="/contact" variant="primary">Work With Us</Button>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-28 px-6 lg:px-10 bg-[#242220]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Our Journey</p>
              <span className="w-8 h-px bg-[#C8A882]" />
            </div>
            <h2 className="font-display font-light text-[#EDE8DF]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Key Milestones
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[#3A3530]" />
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <div key={m.year} className={`relative flex items-start gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} flex-row`}>
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 bg-[#C8A882] mt-1.5" />
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="font-display text-[#C8A882] font-semibold text-2xl">{m.year}</span>
                    <p className="text-[#6B6460] text-sm mt-2 leading-relaxed">{m.event}</p>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">The People</p>
              <span className="w-8 h-px bg-[#C8A882]" />
            </div>
            <h2 className="font-display font-light text-[#EDE8DF]" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Leadership Team
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="relative h-80 overflow-hidden mb-5">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/70 to-transparent" />
                  {/* Hover accent border */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8A882] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
                <h3 className="text-[#EDE8DF] font-medium text-base">{member.name}</h3>
                <p className="text-[#C8A882] text-xs tracking-[0.15em] uppercase mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
