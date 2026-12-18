export type Project = {
  id: string;
  title: string;
  category: "Printing" | "Packaging" | "Graphic Design" | "Branding" | "Marketing Materials" | "Other Projects";
  description: string;
  image: string;
};

export const projectCategories = [
  "All",
  "Printing",
  "Packaging",
  "Graphic Design",
  "Branding",
  "Marketing Materials",
  "Other Projects",
] as const;

// Sample portfolio items. Replace these with genuine Noman Brothers project photos and details.
export const projects: Project[] = [
  {
    id: "p1",
    title: "Premium Business Card Set",
    category: "Printing",
    description:
      "A refined visiting card concept showcasing clean typography and a premium finish. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "p2",
    title: "Brand Identity Presentation",
    category: "Branding",
    description:
      "A cohesive branding presentation demonstrating how identity elements work together. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "p3",
    title: "Custom Product Packaging",
    category: "Packaging",
    description:
      "Packaging design concept focused on shelf presence and brand clarity. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "p4",
    title: "Corporate Brochure Layout",
    category: "Marketing Materials",
    description:
      "A clean brochure layout built to present services with structure and elegance. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "p5",
    title: "Large Format Banner",
    category: "Printing",
    description:
      "A bold large-format display concept designed for visibility and impact. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1530435460869-d13625c69bbf?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "p6",
    title: "Social Campaign Creative",
    category: "Graphic Design",
    description:
      "A promotional social media creative concept with strong visual hierarchy. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "p7",
    title: "Sticker & Label Collection",
    category: "Printing",
    description:
      "Product label concepts showing how colour and finish support brand recognition. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "p8",
    title: "Retail Promotional Material",
    category: "Marketing Materials",
    description:
      "Promotional print material designed to communicate offers clearly. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "p9",
    title: "Custom Brand Stationery",
    category: "Branding",
    description:
      "Stationery system concept including letterhead and identity touchpoints. Sample portfolio item — replace with an actual NB project.",
    image:
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1400&auto=format&fit=crop",
  },
];
