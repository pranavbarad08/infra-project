"use client";

import { useState } from "react";
import Image from "next/image";

type ShowcaseItem = {
  id: number;
  image: string;
  title: string;
  description: string;
  category: "Residential" | "Commercial" | "Industrial";
};

const items: ShowcaseItem[] = [
  { id: 1, image: "https://picsum.photos/seed/infra1/800/600", title: "Skyline Tower Complex", description: "A 52-story mixed-use tower redefining the city skyline with sustainable design.", category: "Commercial" },
  { id: 2, image: "https://picsum.photos/seed/infra2/800/600", title: "Riverside Residences", description: "Luxury waterfront residential community spanning 12 acres.", category: "Residential" },
  { id: 3, image: "https://picsum.photos/seed/infra3/800/600", title: "Metro Industrial Park", description: "State-of-the-art industrial campus with 500,000 sq ft of warehouse space.", category: "Industrial" },
  { id: 4, image: "https://picsum.photos/seed/infra4/800/600", title: "Grand Central Plaza", description: "Premium commercial hub featuring retail, office, and hospitality spaces.", category: "Commercial" },
  { id: 5, image: "https://picsum.photos/seed/infra5/800/600", title: "Hillcrest Villas", description: "Exclusive gated community of 200 premium villas with world-class amenities.", category: "Residential" },
  { id: 6, image: "https://picsum.photos/seed/infra6/800/600", title: "TechZone Manufacturing Hub", description: "Advanced manufacturing facility built to ISO standards.", category: "Industrial" },
  { id: 7, image: "https://picsum.photos/seed/infra7/800/600", title: "Harbor Business District", description: "Waterfront commercial district with 8 interconnected office towers.", category: "Commercial" },
  { id: 8, image: "https://picsum.photos/seed/infra8/800/600", title: "Greenfield Estates", description: "Eco-friendly residential development with solar-powered homes.", category: "Residential" },
  { id: 9, image: "https://picsum.photos/seed/infra9/800/600", title: "Apex Logistics Center", description: "Fully automated logistics and distribution center.", category: "Industrial" },
];

const categories = ["All", "Residential", "Commercial", "Industrial"] as const;

export default function ShowcaseGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightbox, setLightbox] = useState<ShowcaseItem | null>(null);

  const filtered =
    activeCategory === "All" ? items : items.filter((i) => i.category === activeCategory);

  return (
    <>
      {/* Category Filters */}
      <div className="flex flex-wrap gap-3 justify-center mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 text-xs font-medium tracking-[0.15em] uppercase transition-all duration-200 ${
              activeCategory === cat
                ? "bg-[#C8A882] text-[#1C1A18]"
                : "border border-[#3A3530] text-[#6B6460] hover:border-[#C8A882] hover:text-[#C8A882]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <button
            key={item.id}
            onClick={() => setLightbox(item)}
            className="group relative overflow-hidden bg-[#252220] border border-[#3A3530] hover:border-[#C8A882]/50 transition-all duration-300 text-left"
          >
            <div className="relative h-72 overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#1C1A18]/0 group-hover:bg-[#1C1A18]/65 transition-all duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 border border-[#C8A882] flex items-center justify-center text-[#C8A882] text-2xl font-light">
                  +
                </span>
              </div>
              <span className="absolute top-4 left-4 px-3 py-1 bg-[#C8A882] text-[#1C1A18] text-xs font-medium tracking-[0.15em] uppercase">
                {item.category}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-[#EDE8DF] font-semibold text-lg mb-1 group-hover:text-[#C8A882] transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-[#6B6460] text-xs leading-relaxed line-clamp-2">{item.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1A18]/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#252220] border border-[#3A3530] overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#1C1A18]/80 border border-[#3A3530] text-[#A09890] hover:border-[#C8A882] hover:text-[#C8A882] transition-colors duration-200 flex items-center justify-center text-xl font-light"
              aria-label="Close"
            >
              ×
            </button>
            <div className="relative h-80 md:h-[480px]">
              <Image
                src={lightbox.image}
                alt={lightbox.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>
            <div className="p-8">
              <span className="inline-block px-3 py-1 bg-[#C8A882] text-[#1C1A18] text-xs font-medium tracking-[0.15em] uppercase mb-4">
                {lightbox.category}
              </span>
              <h2 className="font-display text-[#EDE8DF] font-bold text-3xl mb-3">{lightbox.title}</h2>
              <p className="text-[#6B6460] leading-relaxed">{lightbox.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
