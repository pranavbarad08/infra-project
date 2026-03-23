"use client";

import { useState } from "react";
import Button from "@/components/Button";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const services = [
  "Commercial Construction", "Residential Development", "Civil Engineering",
  "Road & Highway", "Industrial Facilities", "Water Infrastructure",
  "Energy Infrastructure", "Project Consulting", "Sustainable Design",
];

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 border border-[#C8A882]/40 flex items-center justify-center mb-6">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8A882" strokeWidth="2">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-display text-[#EDE8DF] font-bold text-2xl mb-3">Message Received</h3>
        <p className="text-[#6B6460] text-sm max-w-sm leading-relaxed">
          Thank you for reaching out. Our team will review your enquiry and respond within 24 hours.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", service: "", message: "" }); }}
          className="mt-8 text-[#C8A882] text-xs font-medium tracking-[0.15em] uppercase hover:text-[#EDE8DF] transition-colors duration-200"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const inputCls =
    "w-full bg-[#1C1A18] border border-[#3A3530] text-[#EDE8DF] placeholder-[#4A4540] px-5 py-4 text-sm focus:outline-none focus:border-[#C8A882] transition-colors duration-200";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-[#A09890] text-xs font-medium tracking-[0.15em] uppercase mb-2">
            Full Name <span className="text-[#C8A882]">*</span>
          </label>
          <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="John Smith" className={inputCls} />
        </div>
        <div>
          <label className="block text-[#A09890] text-xs font-medium tracking-[0.15em] uppercase mb-2">
            Email Address <span className="text-[#C8A882]">*</span>
          </label>
          <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="john@company.com" className={inputCls} />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-[#A09890] text-xs font-medium tracking-[0.15em] uppercase mb-2">Phone Number</label>
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className={inputCls} />
        </div>
        <div>
          <label className="block text-[#A09890] text-xs font-medium tracking-[0.15em] uppercase mb-2">Service Required</label>
          <select name="service" value={form.service} onChange={handleChange} className={`${inputCls} appearance-none cursor-pointer`}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => <option key={s} value={s} className="bg-[#1C1A18]">{s}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-[#A09890] text-xs font-medium tracking-[0.15em] uppercase mb-2">
          Project Details <span className="text-[#C8A882]">*</span>
        </label>
        <textarea name="message" required rows={6} value={form.message} onChange={handleChange} placeholder="Tell us about your project — scope, timeline, budget, location..." className={`${inputCls} resize-none`} />
      </div>
      <Button type="submit" variant="primary" className="w-full md:w-auto">Send Enquiry</Button>
    </form>
  );
}
