"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
  const prevPathname = useRef(pathname);
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? "bg-white/96 backdrop-blur-md border-[#E8E1D5] shadow-[0_8px_24px_rgba(15,35,66,0.10)]"
          : "bg-white/95 backdrop-blur-md border-[#E8E1D5]/80 shadow-[0_2px_10px_rgba(15,35,66,0.05)]"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-6 lg:px-8 xl:px-10">
        <Link href="/" className="relative z-10 flex min-w-0 items-center gap-3 sm:gap-4 group" aria-label="Noman Brothers home">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-[#0F2342]/25 bg-[#F1EBDD] sm:h-14 sm:w-14 lg:h-16 lg:w-16">
            <Image
              src="/logo/nb-logo-official.png"
              alt="Noman Brothers logo"
              fill
              className="object-contain p-1.5"
              sizes="(max-width: 640px) 48px, (max-width: 1024px) 56px, 64px"
              priority
            />
          </div>
          <div className="min-w-0 leading-none inline-flex flex-col items-stretch">
            <span className="block font-signature text-[28px] leading-none text-[#0F2342] min-[400px]:text-[34px] sm:text-[40px] lg:text-[44px]">
              Noman Brothers
            </span>
            <span className="mt-1.5 block text-center text-[6px] font-semibold tracking-[0.14em] text-[#0F2342] uppercase whitespace-nowrap min-[400px]:text-[7px] min-[400px]:tracking-[0.2em] sm:mt-2 sm:text-[8.5px] sm:tracking-[0.24em] lg:text-[9px]">
              Designing <span className="text-[#D99B26]">|</span> Printing <span className="text-[#D99B26]">|</span> Marketing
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
                className={`group relative py-2.5 text-[13px] font-medium tracking-[0.03em] transition-colors duration-200 ${
                  active ? "text-[#0F2342]" : "text-[#59554D] hover:text-[#0F2342]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] bg-[#D99B26] transition-all duration-300 ease-out ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a
            href={`tel:${site.phoneTel[2]}`}
            className="hidden xl:inline-flex items-center gap-2 text-[13px] tracking-[0.02em] text-[#59554D] hover:text-[#0F2342] transition-colors"
          >
            <Phone className="h-4 w-4 text-[#D99B26]" />
            <span>{site.phoneDisplay[2]}</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-[#0F2342] bg-[#0F2342] px-6 py-3 text-[13px] font-semibold tracking-[0.03em] text-white transition-all duration-300 hover:bg-[#16345C] hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(15,35,66,0.22)]"
          >
            Let&apos;s Talk
          </Link>
        </div>

        <button
          type="button"
          className="lg:hidden relative z-10 inline-flex h-11 w-11 items-center justify-center text-[#28251F] hover:text-[#0F2342] transition-colors"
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
        className={`lg:hidden border-t border-[#E8E1D5] bg-[#FAF8F3]/98 backdrop-blur-md transition-all duration-300 ${
          open ? "max-h-[70vh] overflow-y-auto" : "max-h-0 overflow-hidden border-transparent"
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
                  active ? "text-[#0F2342]" : "text-[#59554D] hover:text-[#0F2342]"
                }`}
              >
                <span className="flex items-center justify-between">
                  {item.label}
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#D99B26]" />}
                </span>
              </Link>
            );
          })}
          <div className="pt-5 flex flex-col gap-3">
            <a
              href={`tel:${site.phoneTel[2]}`}
              className="inline-flex items-center gap-2 text-sm text-[#59554D]"
            >
              <Phone className="h-4 w-4 text-[#D99B26]" />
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


