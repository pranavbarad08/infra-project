import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

const contactDetails = [
  {
    label: "Head Office",
    value: "123 Infrastructure Avenue\nMetro City, MC 10001",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  },
  {
    label: "Phone",
    value: "+1 (800) 555-APEX\n+1 (800) 555-2739",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>,
  },
  {
    label: "Email",
    value: "info@apexinfra.com\nprojects@apexinfra.com",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  },
  {
    label: "Business Hours",
    value: "Mon – Fri: 8:00 AM – 6:00 PM\nSat: 9:00 AM – 1:00 PM",
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      {/* PAGE HERO */}
      <section className="relative pt-44 pb-28 px-6 lg:px-10 overflow-hidden">
        <Image src="https://picsum.photos/seed/contact-hero/1920/700" alt="Contact hero" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1A18]/90 via-[#1C1A18]/70 to-[#1C1A18]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18] via-transparent to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-px bg-[#C8A882]" />
            <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Get in Touch</p>
          </div>
          <h1 className="font-display font-light text-[#EDE8DF] max-w-xl leading-tight"
              style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
            Contact
            <br />
            <span className="italic text-[#C8A882]">Our Team</span>
          </h1>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">

          {/* Contact Details */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Reach Us</p>
            </div>
            <h2 className="font-display font-light text-[#EDE8DF] mb-6 leading-tight"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>
              Let&apos;s Start a
              <br />
              <span className="italic text-[#C8A882]">Conversation</span>
            </h2>
            <p className="text-[#6B6460] text-sm leading-relaxed mb-10">
              Whether you have a project in mind or just want to learn more about our capabilities, our team is ready to help.
            </p>

            <div className="space-y-8">
              {contactDetails.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 border border-[#C8A882]/30 flex items-center justify-center text-[#C8A882]">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[#C8A882] text-xs font-medium tracking-[0.2em] uppercase mb-1">{item.label}</p>
                    {item.value.split("\n").map((line) => (
                      <p key={line} className="text-[#6B6460] text-sm">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-[#252220] border border-[#3A3530] p-8 md:p-12">
            <div className="flex items-center gap-4 mb-5">
              <span className="w-8 h-px bg-[#C8A882]" />
              <p className="text-[#C8A882] text-xs font-medium tracking-[0.35em] uppercase">Project Enquiry</p>
            </div>
            <h2 className="font-display font-light text-[#EDE8DF] mb-8" style={{ fontSize: "clamp(1.6rem, 2.5vw, 2rem)" }}>
              Tell Us About Your Project
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* MAP PLACEHOLDER */}
      <section className="pb-28 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-72 border border-[#3A3530] overflow-hidden">
            <Image src="https://picsum.photos/seed/map-bg/1920/400" alt="Office location" fill className="object-cover opacity-20" sizes="100vw" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#C8A882] flex items-center justify-center mx-auto mb-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1C1A18" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <p className="text-[#EDE8DF] font-medium text-sm">123 Infrastructure Avenue, Metro City</p>
                <p className="text-[#6B6460] text-xs mt-1">Our Head Office</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
