import Link from "next/link";

const footerLinks = {
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/showcase", label: "Showcase" },
    { href: "/contact", label: "Contact" },
  ],
  Services: [
    { href: "/services", label: "Residential" },
    { href: "/services", label: "Commercial" },
    { href: "/services", label: "Industrial" },
    { href: "/services", label: "Infrastructure" },
    { href: "/services", label: "Consulting" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#141210] border-t border-[#3A3530]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="14" stroke="#C8A882" strokeWidth="1"/>
                <path d="M16 6 L22 14 L16 26 L10 14 Z" stroke="#C8A882" strokeWidth="1" fill="none"/>
                <circle cx="16" cy="16" r="3" fill="#C8A882"/>
              </svg>
              <span className="font-display text-[#EDE8DF] font-semibold text-xl tracking-[0.12em] uppercase">
                Apex<span className="text-[#C8A882]">Infra</span>
              </span>
            </Link>
            <p className="text-[#6B6460] text-sm leading-relaxed max-w-sm mb-8">
              Building tomorrow&apos;s world with precision, integrity, and
              innovation. Over two decades of delivering landmark infrastructure
              projects globally.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {["Li", "Tw", "In", "Yt"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-9 h-9 border border-[#3A3530] flex items-center justify-center text-[#6B6460] hover:border-[#C8A882] hover:text-[#C8A882] transition-colors duration-200 text-xs font-semibold"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-[#EDE8DF] font-medium text-xs tracking-[0.2em] uppercase mb-6">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[#6B6460] text-sm hover:text-[#C8A882] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-[#3A3530] grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Address", value: "123 Infrastructure Ave, Metro City" },
            { label: "Phone", value: "+1 (800) 555-APEX" },
            { label: "Email", value: "info@apexinfra.com" },
          ].map((item) => (
            <div key={item.label}>
              <span className="text-[#C8A882] text-xs font-medium tracking-[0.2em] uppercase">{item.label}</span>
              <p className="text-[#6B6460] text-sm mt-1">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-[#3A3530] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#4A4540] text-xs">
            © {new Date().getFullYear()} Apex Infrastructure. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-[#4A4540] text-xs hover:text-[#C8A882] transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
