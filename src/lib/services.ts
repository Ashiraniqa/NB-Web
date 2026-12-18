export type ServiceItem = {
  title: string;
  description: string;
  image: string;
};

export type ServiceCategory = {
  id: string;
  name: string;
  items: ServiceItem[];
};

export type ServiceSection = {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  categories: ServiceCategory[];
};

export const sections: ServiceSection[] = [
  {
    id: "designing",
    name: "Designing",
    eyebrow: "Creative Division",
    description:
      "Thoughtful design that gives your business a clear, confident identity. From brand visuals to digital presence, we craft designs that look premium and communicate with purpose.",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1600&auto=format&fit=crop",
    categories: [
      {
        id: "web-designing",
        name: "Web Designing",
        items: [
          {
            title: "Websites",
            description:
              "Complete website design solutions tailored to your brand, goals, and customer experience.",
            image:
              "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Web Pages",
            description:
              "Focused landing pages and web pages built for clarity, impact, and easy navigation.",
            image:
              "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Domain",
            description:
              "Guidance on selecting a domain name that fits your brand and supports your online presence.",
            image:
              "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Hosting",
            description:
              "Hosting guidance to help you get your website online with the right setup for your needs.",
            image:
              "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
          },
        ],
      },
      {
        id: "graphic-designing",
        name: "Graphic Designing",
        items: [
          {
            title: "Portfolio",
            description:
              "Professional portfolios that showcase your work and build trust with prospective clients.",
            image:
              "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Magazine",
            description:
              "Editorial layouts with strong typography and visual hierarchy for magazines and publications.",
            image:
              "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Logo",
            description:
              "Distinctive logos that capture your brand personality and leave a lasting impression.",
            image:
              "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Branding",
            description:
              "Cohesive brand identity systems that bring consistency across every customer touchpoint.",
            image:
              "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1200&auto=format&fit=crop",
          },
        ],
      },
    ],
  },
  {
    id: "printing",
    name: "Printing",
    eyebrow: "Printing Division",
    description:
      "High-quality printing with sharp detail, rich colour, and professional finishing. We handle everything from everyday business stationery to large-format and packaging needs.",
    image:
      "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=1600&auto=format&fit=crop",
    categories: [
      {
        id: "offset-printing",
        name: "Offset Printing",
        items: [
          {
            title: "Profile",
            description:
              "Consistent printing for your business profile materials with sharp, reliable results.",
            image:
              "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Annual Report",
            description:
              "Professional printing of annual reports with crisp detail and clean finishing.",
            image:
              "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Brochures",
            description:
              "Informative, beautifully printed brochures that showcase your offerings with style.",
            image:
              "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Boxes and Packaging",
            description:
              "Custom packaging and box printing that protects your product and elevates your brand presentation.",
            image: "/images/Boxes.jpg",
          },
        ],
      },
      {
        id: "digital-printing",
        name: "Digital Printing",
        items: [
          {
            title: "DTF",
            description:
              "Vibrant DTF prints suitable for detailed, colourful designs on a variety of garments.",
            image: "/images/Sukuna Manga Print T-Shirt Mockup.png",
          },
          {
            title: "UV DTF",
            description:
              "UV DTF prints with striking finishes on garments and promotional items.",
            image:
              "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Vinyl",
            description:
              "Vinyl prints for durable, vibrant results on a range of products.",
            image:
              "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Panaflex",
            description:
              "Panaflex prints for precise, high-quality results on selected materials.",
            image:
              "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
          },
        ],
      },
    ],
  },
  {
    id: "marketing",
    name: "Marketing",
    eyebrow: "Marketing Division",
    description:
      "Practical marketing support to help your business get noticed. We create promotional content and social media visuals that keep your brand active and engaging.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1600&auto=format&fit=crop",
    categories: [
      {
        id: "social-media-marketing",
        name: "Social Media Marketing",
        items: [
          {
            title: "Facebook",
            description:
              "Brand-focused Facebook content and promotions designed to build visibility and engagement.",
            image:
              "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Instagram",
            description:
              "Visually engaging Instagram content that reflects your brand and connects with your audience.",
            image:
              "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "TikTok",
            description:
              "Creative short-form content ideas and visuals tailored for TikTok's fast-moving audience.",
            image:
              "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Posts",
            description:
              "Custom-designed posts that keep your feed professional, on-brand, and attention-grabbing.",
            image:
              "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Reels",
            description:
              "Eye-catching reel creatives designed to boost reach and bring your brand to life in motion.",
            image:
              "https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1200&auto=format&fit=crop",
          },
        ],
      },
      {
        id: "whatsapp-marketing",
        name: "WhatsApp Marketing",
        items: [
          {
            title: "Software",
            description:
              "Marketing software and tooling support for your campaigns.",
            image:
              "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Data",
            description:
              "Data-driven marketing insights to guide your promotions.",
            image:
              "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1200&auto=format&fit=crop",
          },
          {
            title: "Training",
            description:
              "Training sessions to help your team use design, print, and marketing tools effectively.",
            image:
              "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
          },
        ],
      },
    ],
  },
];
