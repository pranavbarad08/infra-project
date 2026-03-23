type ServiceCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="group relative p-8 border border-[#3A3530] bg-[#252220] hover:border-[#C8A882]/50 hover:bg-[#2C2926] transition-all duration-300 cursor-default overflow-hidden">
      {/* Top accent line on hover */}
      <div className="absolute top-0 left-0 w-0 h-px bg-[#C8A882] group-hover:w-full transition-all duration-500" />

      <div className="w-12 h-12 flex items-center justify-center border border-[#C8A882]/30 text-[#C8A882] mb-6 group-hover:border-[#C8A882] group-hover:bg-[#C8A882]/10 transition-all duration-300">
        {icon}
      </div>

      <h3 className="font-display text-[#EDE8DF] font-semibold text-xl mb-3 group-hover:text-[#C8A882] transition-colors duration-300">
        {title}
      </h3>
      <p className="text-[#6B6460] text-sm leading-relaxed">{description}</p>
    </div>
  );
}
