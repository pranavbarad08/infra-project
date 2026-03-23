import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  image: string;
  title: string;
  category: string;
  location: string;
  href?: string;
};

export default function ProjectCard({
  image,
  title,
  category,
  location,
  href = "/projects",
}: ProjectCardProps) {
  return (
    <Link href={href} className="group block overflow-hidden bg-[#252220] border border-[#3A3530] hover:border-[#C8A882]/40 transition-all duration-300">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-108"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Warm dark overlay */}
        <div className="absolute inset-0 bg-[#1C1A18]/50 group-hover:bg-[#1C1A18]/20 transition-colors duration-300" />
        {/* Category badge */}
        <span className="absolute top-4 left-4 px-3 py-1 bg-[#C8A882] text-[#1C1A18] text-xs font-medium tracking-[0.15em] uppercase">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-[#EDE8DF] font-semibold text-xl mb-2 group-hover:text-[#C8A882] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-[#6B6460] text-sm flex items-center gap-2">
          <span className="w-4 h-px bg-[#C8A882]" />
          {location}
        </p>
      </div>
    </Link>
  );
}
