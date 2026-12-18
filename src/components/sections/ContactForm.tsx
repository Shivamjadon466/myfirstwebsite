"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SERVICES } from "@/data/services";

interface ContactFormProps {
  compact?: boolean;
  defaultService?: string;
}

export function ContactForm({ compact = false, defaultService = "" }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: defaultService || SERVICES[0].title,
    budget: "$2,500 – $10,000",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.name.trim()) next.name = "Please enter your full name.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      next.message = "Please share a few details about your project (min. 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#FF552E]/35 bg-[#FF552E]/10 p-8 text-center space-y-4 animate-fade-in">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF552E] text-[#171719] shadow-lg">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-2xl font-extrabold text-[#F2EADD]">Message Received!</h3>
        <p className="text-sm sm:text-base text-[#C8BCA8] max-w-md mx-auto">
          Thank you, <strong className="text-[#F2EADD]">{formData.name}</strong>. Our strategy team
          will review your request for{" "}
          <strong className="text-[#FF7856]">{formData.service}</strong> and respond to{" "}
          <strong className="text-[#F2EADD]">{formData.email}</strong> within 1 business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              phone: "",
              company: "",
              service: SERVICES[0].title,
              budget: "$2,500 – $10,000",
              message: "",
            });
          }}
          className="glass-pill inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-[#F2EADD] transition-colors hover:bg-[#F2EADD] hover:text-[#171719] cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: "" });
            }}
            placeholder="Alex Morgan"
            className={`glass-input w-full rounded-xl px-4 py-3 text-sm ${
              errors.name ? "!border-rose-400" : ""
            }`}
          />
          {errors.name && <p className="mt-1 text-xs font-medium text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
            Work Email *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: "" });
            }}
            placeholder="alex@company.com"
            className={`glass-input w-full rounded-xl px-4 py-3 text-sm ${
              errors.email ? "!border-rose-400" : ""
            }`}
          />
          {errors.email && <p className="mt-1 text-xs font-medium text-rose-400">{errors.email}</p>}
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+1 (555) 234-5678"
            className="glass-input w-full rounded-xl px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
            Company / Website
          </label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Acme Corp"
            className="glass-input w-full rounded-xl px-4 py-3 text-sm"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
            Service Interested In
          </label>
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="glass-input w-full rounded-xl px-4 py-3 text-sm"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Full-Stack Digital Partnership">Full-Stack Digital Partnership</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
            Estimated Budget
          </label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="glass-input w-full rounded-xl px-4 py-3 text-sm"
          >
            <option value="Under $2,500">Under $2,500</option>
            <option value="$2,500 – $10,000">$2,500 – $10,000</option>
            <option value="$10,000 – $25,000">$10,000 – $25,000</option>
            <option value="$25,000+">$25,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-[#C8BCA8] mb-1.5">
          Project Details *
        </label>
        <textarea
          rows={compact ? 4 : 5}
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: "" });
          }}
          placeholder="Tell us about your goals, current challenges, and target timeline..."
          className={`glass-input w-full rounded-xl px-4 py-3 text-sm resize-y ${
            errors.message ? "!border-rose-400" : ""
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-rose-400">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FF552E] px-7 py-3.5 text-sm font-bold text-[#171719] shadow-[0_10px_28px_rgba(255,85,46,0.32)] transition-all duration-200 hover:bg-[#FF7856] hover:-translate-y-0.5 cursor-pointer"
      >
        Send Message
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
