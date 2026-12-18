"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Share2,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative bg-[#0E0E10] text-[#C8BCA8] border-t border-[#F2EADD]/12 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-64 w-96 rounded-full bg-[#FF552E]/10 blur-3xl"
      />

      {/* Newsletter Bar */}
      <div className="relative border-b border-[#F2EADD]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF552E] mb-2">
              Growth &amp; Tech Insights
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F2EADD] tracking-tight">
              Monthly playbooks on paid ads, AI automation &amp; software scale.
            </h3>
          </div>

          <div className="w-full max-w-md">
            {subscribed ? (
              <div className="flex items-center gap-2.5 rounded-2xl bg-[#FF552E]/15 border border-[#FF552E]/35 px-4 py-3.5 text-sm font-medium text-[#F2EADD]">
                <CheckCircle2 className="h-5 w-5 text-[#FF552E] shrink-0" />
                <span>You&apos;re subscribed! Watch your inbox for our next issue.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  aria-label="Work email address"
                  className="glass-input flex-1 rounded-full px-5 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF552E] px-6 py-3 text-sm font-bold text-[#171719] transition-all hover:bg-[#FF7856] hover:shadow-[0_0_24px_rgba(255,85,46,0.35)] whitespace-nowrap cursor-pointer"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-5">
          <Link href="/" className="inline-block">
            <BrandLogo variant="light" showTagline />
          </Link>
          <p className="text-sm leading-relaxed text-[#C8BCA8]/90 max-w-sm">
            {SITE_CONFIG.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#F2EADD] transition-colors hover:border-[#FF552E]/60 hover:text-[#FF7856]"
              >
                <Share2 className="h-3 w-3 text-[#FF552E]" />
                {social.name}
              </a>
            ))}
          </div>
        </div>

        {/* Company Links */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2EADD] mb-4">
            Company
          </h4>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: "Home", href: "/" },
              { label: "About Us", href: "/about" },
              { label: "Portfolio", href: "/portfolio" },
              { label: "Pricing", href: "/pricing" },
              { label: "Blog & Insights", href: "/blog" },
              { label: "Contact Us", href: "/contact" },
              { label: "Get a Quote", href: "/quote" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[#C8BCA8] hover:text-[#FF552E] transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services Links */}
        <div className="lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2EADD] mb-4">
            Services
          </h4>
          <ul className="space-y-2.5 text-sm">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services#${service.id}`}
                  className="text-[#C8BCA8] hover:text-[#FF552E] transition-colors"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-3 space-y-3.5 text-sm">
          <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#F2EADD] mb-4">
            Get in Touch
          </h4>
          <div className="flex items-start gap-3">
            <MapPin className="h-4 w-4 text-[#FF552E] mt-0.5 shrink-0" />
            <span>{SITE_CONFIG.address}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-[#FF552E] shrink-0" />
            <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-[#F2EADD] transition-colors">
              {SITE_CONFIG.phone}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-[#FF552E] shrink-0" />
            <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#F2EADD] transition-colors">
              {SITE_CONFIG.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 text-[#FF552E] shrink-0" />
            <span>{SITE_CONFIG.hours}</span>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#F2EADD]/10 bg-[#0A0A0B]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9F9585]">
          <p>
            © {SITE_CONFIG.year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-[#F2EADD] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-[#F2EADD] transition-colors">
              Terms of Service
            </Link>
            <Link href="/quote" className="text-[#FF7856] hover:underline font-medium">
              Request Proposal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
