"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";
import BrandMark from "./BrandMark";
import { PROFILE } from "@/data/site";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 transition-all duration-200 sm:px-4"
      style={{ paddingTop: scrolled ? "12px" : "18px" }}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-16 items-center justify-between gap-2 rounded-full transition-all duration-500 ${
          scrolled
            ? "glass-nav max-w-[920px] px-3.5 sm:px-5"
            : "max-w-[1120px] bg-white/55 px-3.5 backdrop-blur-md ring-1 ring-white/75 sm:px-5"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.2, 0.64, 1)" }}
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full pr-1"
          aria-current={isActive("/") ? "page" : undefined}
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="text-[1.04rem] font-extrabold tracking-tight text-[#0F1B2D]">
            {PROFILE.wordmarkLead}
            <span className="text-[#2563EB]">{PROFILE.wordmarkTail}</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 text-[0.94rem] font-medium text-[#0F1B2D] lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 transition ${
                  isActive(item.href)
                    ? "bg-[#EDF1F4] font-semibold text-[#0F1B2D]"
                    : "text-[#334155] hover:bg-[#EDF1F4]/70 hover:text-[#0F1B2D]"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right CTA & mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className="hidden whitespace-nowrap rounded-full bg-[#0F1B2D] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2563EB] sm:inline-flex"
          >
            Hire / Connect
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E1E7EF] bg-white text-[#0F1B2D] shadow-sm lg:hidden"
          >
            {mobileOpen ? <FiX size={18} aria-hidden="true" /> : <FiMenu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2.5 max-w-[920px] rounded-[24px] border border-[#E1E7EF] bg-white/95 p-4 shadow-[0_24px_60px_rgba(15,27,45,0.16)] backdrop-blur-xl lg:hidden">
          <div className="grid gap-1">
            {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold ${
                  isActive(item.href)
                    ? "bg-[#EEF5FF] text-[#2563EB]"
                    : "text-[#0F1B2D] hover:bg-[#F4F8FC]"
                }`}
              >
                {item.label}
                <FiArrowRight size={15} className="opacity-45" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-3 flex w-full items-center justify-center rounded-full bg-[#0F1B2D] px-5 py-3 text-sm font-semibold text-white"
          >
            Get in Touch
          </Link>
        </div>
      )}
    </header>
  );
}
