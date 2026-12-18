"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const next = window.scrollY > 20;
        setScrolled((prev) => (prev === next ? prev : next));
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  // close menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? "bg-[#FAF8F3]/95 backdrop-blur-md border-[#E8E1D5] shadow-[0_10px_28px_rgba(0,0,0,0.2)]"
          : "bg-transparent border-[#E8E1D5]"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-6 lg:px-8 xl:px-10">
        <Link href="/" className="relative z-10 flex items-center gap-3 group" aria-label="Noman Brothers home">
          <div className="relative h-14 w-14 sm:h-16 sm:w-16 overflow-hidden rounded-full ring-1 ring-[#1A2A4A]/40 bg-[#F1EBDD]">
            <Image
              src="/logo/nb-logo-official.png"
              alt="Noman Brothers logo"
              fill
              className="object-contain p-1.5"
              sizes="56px"
              priority
            />
          </div>
          <div className="hidden sm:block leading-none">
            <span className="block font-display text-[22px] tracking-wide text-[#28251F]">
              Noman Brothers
            </span>
            <span className="mt-1 block text-[9px] font-semibold tracking-[0.28em] text-[#1A2A4A] uppercase">
              Designing <span className="text-[#1A2A4A]">|</span> Printing <span className="text-[#1A2A4A]">|</span> Marketing
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10" aria-label="Primary navigation">
          {site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2.5 text-[13px] font-medium tracking-[0.03em] transition-colors duration-200 ${
                  active ? "text-[#1A2A4A]" : "text-[#777168] hover:text-[#28251F]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-px bg-[#1A2A4A] transition-all duration-300 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href={`tel:${site.phoneTel[2]}`}
            className="hidden xl:inline-flex items-center gap-2 text-[13px] tracking-[0.02em] text-[#777168] hover:text-[#1A2A4A] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#1A2A4A]" />
            <span>{site.phoneDisplay[2]}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-[#1A2A4A] bg-[#1A2A4A] px-6 py-3 text-[13px] font-semibold tracking-[0.03em] text-white transition-all duration-300 hover:border-[#1A2A4A] hover:bg-[#1A2A4A] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,0.2)]"
          >
            Let&apos;s Talk
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden relative z-10 inline-flex h-11 w-11 items-center justify-center text-[#28251F] hover:text-[#1A2A4A] transition-colors"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      <div
        id="mobile-nav"
        className={`lg:hidden overflow-hidden border-t border-[#E8E1D5] bg-[#FAF8F3]/98 backdrop-blur-md transition-all duration-300 ${
          open ? "max-h-[520px]" : "max-h-0 border-transparent"
        }`}
      >
        <nav className="mx-auto max-w-[1400px] px-5 sm:px-6 py-5 flex flex-col" aria-label="Mobile navigation">
          {site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-3.5 text-[15px] font-medium border-b border-[#E8E1D5] last:border-b-0 transition-colors ${
                  active ? "text-[#1A2A4A]" : "text-[#777168] hover:text-[#1A2A4A]"
                }`}
              >
                <span className="flex items-center justify-between">
                  {item.label}
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#1A2A4A]" />}
                </span>
              </Link>
            );
          })}
          <div className="pt-5 flex flex-col gap-3">
            <a
              href={`tel:${site.phoneTel[2]}`}
              className="inline-flex items-center gap-2 text-sm text-[#777168]"
            >
              <Phone className="h-4 w-4 text-[#1A2A4A]" />
              {site.phoneDisplay[2]}
            </a>
            <Link href="/contact" className="btn-gold w-full justify-center">
              Let&apos;s Talk
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
