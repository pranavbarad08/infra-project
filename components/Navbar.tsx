"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/showcase", label: "Showcase" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-[#1C1A18]/96 backdrop-blur-md shadow-xl shadow-black/40 border-b border-[#3A3530]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Ornamental icon matching Luxhom style */}
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="#C8A882" strokeWidth="1"/>
              <path d="M16 6 L22 14 L16 26 L10 14 Z" stroke="#C8A882" strokeWidth="1" fill="none"/>
              <circle cx="16" cy="16" r="3" fill="#C8A882"/>
            </svg>
            <span className="font-display text-[#EDE8DF] font-semibold text-xl tracking-[0.12em] uppercase">
              Apex<span className="text-[#C8A882]">Infra</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-200 hover:text-[#C8A882] ${
                  pathname === link.href ? "text-[#C8A882]" : "text-[#A09890]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-2 px-6 py-2.5 bg-[#C8A882] text-[#1C1A18] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#D9BFA0] transition-colors duration-200"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <span className={`block w-6 h-px bg-[#EDE8DF] transition-all duration-300 ${isOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-6 h-px bg-[#EDE8DF] transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-px bg-[#EDE8DF] transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-screen" : "max-h-0"} bg-[#1C1A18]/98 backdrop-blur-md border-t border-[#3A3530]`}>
        <div className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs font-medium tracking-[0.15em] uppercase transition-colors duration-200 hover:text-[#C8A882] ${
                pathname === link.href ? "text-[#C8A882]" : "text-[#A09890]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-2 px-6 py-3 bg-[#C8A882] text-[#1C1A18] text-xs font-semibold tracking-[0.15em] uppercase text-center hover:bg-[#D9BFA0] transition-colors duration-200"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
