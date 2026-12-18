import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#070b14] text-cream border-t border-gold/15">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid gap-12 lg:gap-10 md:grid-cols-2 xl:grid-cols-12">
          {/* Brand */}
          <div className="xl:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4 group">
              <div className="relative h-14 w-14 overflow-hidden rounded-full ring-1 ring-gold/25 bg-[#0b1220]">
                <Image
                  src="/logo/nb-logo-official.png"
                  alt="Noman Brothers logo"
                  fill
                  className="object-contain p-2"
                  sizes="56px"
                />
              </div>
              <div className="leading-none">
                <span className="block font-display text-2xl tracking-wide text-cream">
                  Noman Brothers
                </span>
                <span className="mt-1.5 block text-[10px] font-semibold tracking-[0.26em] text-gold/90 uppercase">
                  Designing <span className="text-gold/50">|</span> Printing <span className="text-gold/50">|</span> Marketing
                </span>
              </div>
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-7 text-cream/65">
              Your trusted partner for creative design, professional printing, and
              impactful marketing solutions. We help businesses bring their ideas to
              life with quality and care.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Noman Brothers on Facebook"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] text-cream/70 transition-all duration-300 hover:border-gold/50 hover:text-gold hover:-translate-y-0.5"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] text-cream/70 transition-all duration-300 hover:border-gold/50 hover:text-gold hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email Noman Brothers"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] text-cream/70 transition-all duration-300 hover:border-gold/50 hover:text-gold hover:-translate-y-0.5"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="xl:col-span-2">
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-cream">
              Quick Links
            </h3>
            <div className="mt-5 h-px w-10 bg-gold/70" />
            <ul className="mt-6 space-y-3.5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[15px] text-cream/65 transition-colors hover:text-gold"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="xl:col-span-2">
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-cream">
              Our Services
            </h3>
            <div className="mt-5 h-px w-10 bg-gold/70" />
            <ul className="mt-6 space-y-3.5">
              {[
                { label: "Designing", href: "/services#designing" },
                { label: "Printing", href: "/services#printing" },
                { label: "Marketing", href: "/services#marketing" },
                { label: "Offset Printing", href: "/services#printing" },
                { label: "Branding & Logo", href: "/services#designing" },
                { label: "Social Media Marketing", href: "/services#marketing" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[15px] text-cream/65 transition-colors hover:text-gold"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="xl:col-span-4">
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-cream">
              Contact Us
            </h3>
            <div className="mt-5 h-px w-10 bg-gold/70" />
            <ul className="mt-6 space-y-5">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 flex-none text-gold" />
                <span className="text-[15px] leading-7 text-cream/65">
                  {site.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 flex-none text-gold" />
                <div className="text-[15px] leading-7 text-cream/65">
                  {site.phoneDisplay.map((p, i) => (
                    <a
                      key={p}
                      href={`tel:${site.phoneTel[i]}`}
                      className="block hover:text-gold transition-colors"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 flex-none text-gold" />
                <a
                  href={`mailto:${site.email}`}
                  className="text-[15px] text-cream/65 hover:text-gold transition-colors break-all"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 h-5 w-5 flex-none text-gold" />
                <span className="text-[15px] leading-7 text-cream/65">
                  Visit or call us for enquiries.
                  <span className="block text-cream/45 text-sm">We&apos;re happy to assist your business.</span>
                </span>
              </li>
            </ul>
            <a
              href={site.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-2 transition-colors"
            >
              Get Directions
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 sm:px-6 lg:px-8 py-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-cream/45">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-sm text-cream/40">
            <span className="text-gold/70">Designing</span>
            <span className="mx-2 text-cream/20">|</span>
            <span className="text-gold/70">Printing</span>
            <span className="mx-2 text-cream/20">|</span>
            <span className="text-gold/70">Marketing</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
