import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShowcaseGallery from "@/components/ShowcaseGallery";

export default function ShowcasePage() {
  return (
    <>
      <Navbar />

      {/* PAGE HERO */}
      <section className="relative pt-44 pb-28 px-6 lg:px-10 overflow-hidden">
        <Image src="https://picsum.photos/seed/showcase-hero/1920/700" alt="Showcase hero" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A18]/90 via-[#1C1A18]/70 to-[#1C1A18]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18] via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Visual Portfolio</p>
          </div>
          <h1 className="font-display font-light text-[#EDE8DF] max-w-xl leading-tight"
              style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
            Project
            <br />
            <span className="italic text-[#C8A882]">Showcase</span>
          </h1>
          <p className="text-[#6B6460] mt-4 max-w-md text-sm leading-relaxed">
            A curated gallery of our most iconic completed works across residential, commercial, and industrial sectors.
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <ShowcaseGallery />
        </div>
      </section>

      <Footer />
    </>
  );
}
