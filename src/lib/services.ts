export type Service = {
  title: string;
  description: string;
  image: string;
};

export type ServiceDivision = {
  id: "designing" | "printing" | "marketing";
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  items: Service[];
  note?: string;
};

export const divisions: ServiceDivision[] = [
  {
    id: "designing",
    name: "Designing",
    eyebrow: "Creative Division",
    description:
      "Thoughtful design that gives your business a clear, confident identity. From brand visuals to digital presence, we craft designs that look premium and communicate with purpose.",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1600&auto=format&fit=crop",
    items: [
      {
        title: "Web Designing",
        description:
          "Modern, responsive website layouts designed to represent your business professionally and convert visitors into enquiries.",
        image:
          "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Website Design",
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
        title: "Graphic Designing",
        description:
          "Creative visuals for print and digital use, designed to make your message stand out.",
        image:
          "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Logo Design",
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
      {
        title: "Brochure Design",
        description:
          "Well-structured brochures that present your products and services with elegance and clarity.",
        image:
          "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Portfolio Design",
        description:
          "Professional portfolios that showcase your work and build trust with prospective clients.",
        image:
          "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Magazine Design",
        description:
          "Editorial layouts with strong typography and visual hierarchy for magazines and publications.",
        image:
          "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop",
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
    note: "Domain and hosting availability can be confirmed based on your project requirements. Contact us for details.",
  },
  {
    id: "printing",
    name: "Printing",
    eyebrow: "Printing Division",
    description:
      "High-quality printing with sharp detail, rich colour, and professional finishing. We handle everything from everyday business stationery to large-format and packaging needs.",
    image:
      "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=1600&auto=format&fit=crop",
    items: [
      {
        title: "Offset Printing",
        description:
          "Reliable, high-volume printing with consistent colour and crisp results for professional materials.",
        image:
          "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Flex Printing",
        description:
          "Bold, durable flex prints ideal for outdoor visibility, promotions, and large displays.",
        image:
          "https://images.unsplash.com/photo-1530435460869-d13625c69bbf?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Graphic Designing",
        description:
          "Print-ready artwork and layouts prepared with attention to detail, colour, and finishing.",
        image:
          "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Large Format Printing",
        description:
          "Impactful large-scale prints for banners, displays, and promotional visibility.",
        image:
          "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Marketing Materials",
        description:
          "Printed materials that support your promotions, campaigns, and day-to-day business communication.",
        image:
          "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Boxes & Packaging",
        description:
          "Custom packaging and box printing that protects your product and elevates your brand presentation.",
        image: "/images/Boxes.jpg",
      },
      {
        title: "Visiting Cards",
        description:
          "Premium business cards with professional finishes that make a strong first impression.",
        image:
          "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Bill Books",
        description:
          "Practical, well-printed bill books and carbonless pads for smooth business operations.",
        image:
          "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Letterheads",
        description:
          "Professional letterheads that bring credibility and consistency to your business correspondence.",
        image:
          "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Calendars",
        description:
          "Custom calendars that keep your brand visible all year round with clean, practical design.",
        image:
          "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Brochures",
        description:
          "Informative, beautifully printed brochures that showcase your offerings with style.",
        image:
          "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Stickers & Labels",
        description:
          "Custom stickers and labels in a range of shapes and finishes for products and packaging.",
        image:
          "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Banners & Flex",
        description:
          "Eye-catching banners and flex prints designed to get your message noticed.",
        image:
          "https://images.unsplash.com/photo-1530435460869-d13625c69bbf?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Digital Printing",
        description:
          "Fast, flexible digital printing for sharp results on short runs and quick turnarounds.",
        image:
          "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "DTF Printing",
        description:
          "Vibrant DTF prints suitable for detailed, colourful designs on a variety of garments.",
        image: "/images/Sukuna Manga Print T-Shirt Mockup.png",
      },
      {
        title: "UV Printing",
        description:
          "Durable UV printing for striking finishes on selected materials and promotional items.",
        image:
          "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop",
      },
    ],
    note: "Service availability, materials, and finishing options may vary by project. Share your requirement and we’ll guide you to the best option.",
  },
  {
    id: "marketing",
    name: "Marketing",
    eyebrow: "Marketing Division",
    description:
      "Practical marketing support to help your business get noticed. We create promotional content and social media visuals that keep your brand active and engaging.",
    image:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1600&auto=format&fit=crop",
    items: [
      {
        title: "Social Media Marketing",
        description:
          "Strategic social media support to help your brand reach the right audience with consistent messaging.",
        image:
          "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Facebook Marketing",
        description:
          "Brand-focused Facebook content and promotions designed to build visibility and engagement.",
        image:
          "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Instagram Marketing",
        description:
          "Visually engaging Instagram content that reflects your brand and connects with your audience.",
        image:
          "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "TikTok Marketing",
        description:
          "Creative short-form content ideas and visuals tailored for TikTok's fast-moving audience.",
        image:
          "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Social Media Posts",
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
      {
        title: "Stories",
        description:
          "Branded story designs for announcements, offers, and day-to-day audience engagement.",
        image:
          "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "WhatsApp Marketing",
        description:
          "Direct promotional creatives and messaging support for reaching customers on WhatsApp.",
        image:
          "https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=1200&auto=format&fit=crop",
      },
      {
        title: "Business Promotions",
        description:
          "Promotional campaigns and materials that help you announce offers, launches, and business updates.",
        image:
          "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1200&auto=format&fit=crop",
      },
    ],
  },
];

export const allServices = divisions.flatMap((d) =>
  d.items.map((item) => ({ ...item, division: d.name, divisionId: d.id }))
);
