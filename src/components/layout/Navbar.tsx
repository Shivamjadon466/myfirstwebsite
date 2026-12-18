"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAV_LINKS } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled ? "glass-nav-scrolled" : "glass-nav"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[74px] items-center justify-between gap-4">
            <Link
              href="/"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF552E] rounded-lg"
            >
              <BrandLogo variant="light" />
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      active
                        ? "text-[#F2EADD] bg-[#F2EADD]/10"
                        : "text-[#C8BCA8] hover:text-[#F2EADD] hover:bg-[#F2EADD]/[0.06]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#FF552E]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Frosted Pill CTA (matching reference screenshot) */}
            <div className="hidden lg:flex items-center gap-3 pl-3 border-l border-[#F2EADD]/15">
              <Link
                href="/quote"
                className="group glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#F2EADD] transition-all duration-200 hover:bg-[#FF552E] hover:border-[#FF552E] hover:text-[#171719] hover:shadow-[0_0_25px_rgba(255,85,46,0.4)]"
              >
                Get a quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden glass-pill inline-flex items-center justify-center rounded-full p-2.5 text-[#F2EADD] transition-colors hover:border-[#FF552E]/60"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute right-0 top-[74px] bottom-0 w-full max-w-xs bg-[#171719]/95 backdrop-blur-2xl shadow-2xl border-l border-[#F2EADD]/15 flex flex-col justify-between p-6 overflow-y-auto">
            <nav aria-label="Mobile" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      active
                        ? "bg-[#FF552E]/15 text-[#FF7856] border border-[#FF552E]/30"
                        : "text-[#F2EADD]/85 hover:bg-[#F2EADD]/[0.06] hover:text-[#F2EADD]"
                    }`}
                  >
                    {link.label}
                    {active && <span className="h-2 w-2 rounded-full bg-[#FF552E]" />}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-6 border-t border-[#F2EADD]/12 space-y-3">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FF552E] px-5 py-3.5 text-sm font-bold text-[#171719] shadow-lg shadow-[#FF552E]/25 transition-colors hover:bg-[#FF7856]"
              >
                Get a free quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="glass-pill flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-[#F2EADD] transition-colors hover:bg-[#F2EADD]/10"
              >
                Contact Our Team
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
