export const site = {
  name: "Noman Brothers",
  shortName: "NB",
  tagline: "Designing | Printing | Marketing",
  description:
    "Noman Brothers is a Karachi-based creative, printing, and marketing company providing complete business solutions—from design and print to brand promotion.",
  url: "https://nomanbrothers.com",
  phoneDisplay: ["+92-21-32628887", "+92-21-32625875", "+92-345-3344800"],
  phoneTel: ["+922132628887", "+922132625875", "+923453344800"],
  whatsappNumber: "923453344800",
  whatsappUrl: "https://wa.me/923453344800",
  email: "call.nomanbrothers@gmail.com",
  facebookName: "Nomanbrother",
  facebookUrl: "https://www.facebook.com/search/top?q=Nomanbrother",
  addressLines: [
    "2-A, Mezzanine Floor,",
    "Fahim Manzil,",
    "Pakistan Chowk,",
    "Karachi, Pakistan.",
  ],
  addressFull:
    "2-A, Mezzanine Floor, Fahim Manzil, Pakistan Chowk, Karachi, Pakistan",
  mapEmbedUrl:
    "https://www.google.com/maps?q=2-A,+Mezzanine+Floor,+Fahim+Manzil,+Pakistan+Chowk,+Karachi,+Pakistan&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=2-A%2C+Mezzanine+Floor%2C+Fahim+Manzil%2C+Pakistan+Chowk%2C+Karachi%2C+Pakistan",
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Designing", href: "/designing" },
    { label: "Printing", href: "/printing" },
    { label: "Marketing", href: "/marketing" },
    { label: "Our Clients", href: "/clients" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function whatsappLink(message: string) {
  return `${site.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
