import { cache } from "react";
import { fallbackVisitStore, type VisitStoreContent } from "./visit-store-content";

export type NavLink = {
  label: string;
  href: string;
};

export type FooterLink = {
  label: string;
  href: string;
};

export type PromiseIconKey = "value" | "repair" | "genuine";

export type FooterPromise = {
  title: string;
  copy: string;
  icon: PromiseIconKey;
};

export type ContactKind = "phone" | "whatsapp" | "email" | "map";

export type ContactMethod = {
  kind: ContactKind;
  label: string;
  value: string;
  href: string;
};

export type FAQ = {
  question: string;
  answer: string;
  defaultOpen?: boolean;
};

export type HeroSlide = {
  type: "image" | "video";
  url: string;
  poster?: string;
};

export type HeroContent = {
  image: string;
  video?: string;
  videoPoster?: string;
  slides?: HeroSlide[];
  badge: string;
  title: string[];
  description: string;
};

export type SlideItem = { type: "image"; url: string } | { type: "video"; url: string };

export type CategoryCard = {
  name: string;
  desc: string;
  image: string;
  slideItems?: SlideItem[];
};

export type ProductCard = {
  title: string;
  desc: string;
  img: string;
  video?: string;
};

export type ProductCategory = {
  name: string;
  heroImage: string;
  heroVideo?: string;
  heading: string[];
  desc1: string;
  desc2: string;
  subProducts: ProductCard[];
};

export type Review = {
  company: string;
  text: string;
  author: string;
  location: string;
  avatar: string;
};

export type ArticleSection = {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  checkmarks?: string[];
  closingParagraphs?: string[];
};

export type NewsArticle = {
  slug?: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  content?: string[];
  tags?: string[];
  source?: string;
  bodyImage?: string;
  sideImages?: string[];
  sideImagesAfterSection?: number;
  sections?: ArticleSection[];
};

export function toArticleSlug(article: Pick<NewsArticle, "slug" | "title">): string {
  if (article.slug) return article.slug;
  if (!article.title) return "";
  return article.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type AboutRange = {
  title: string;
  description: string;
  image: string;
};

export type IconBullet = {
  icon: string;
  title: string;
};

export type PartnerCard = {
  title: string;
  desc: string;
  red: boolean;
  icon: "globe" | "tools" | "pricing" | "support";
};

export type DealerStep = {
  n: string;
  title: string;
  desc: string;
};

export type MediaItem = {
  type: "image" | "video";
  url: string;
  poster?: string;
};

export type ShowcasePanel = {
  media: MediaItem;
  badge?: string;
  heading: string[];
  description: string;
  productName: string;
  link?: string;
};

export type HighlightItem = {
  media: MediaItem;
  alt: string;
  link?: string;
};

export type SiteContent = {
  visitStore: VisitStoreContent;
  launchVideo: string;
  home: {
    hero: HeroContent;
    stats: {
      metrics: string[];
    };
    topCategories: CategoryCard[];
    aboutImage: string;
    clientLogos: string[];
    productShowcase: ShowcasePanel[];
    productHighlights: HighlightItem[];
    testimonials: {
      heroPhoto: string;
      googleImage: string;
      metaImage: string;
      heroMetric: string;
      heroMetricLabel: string;
      googleRating: string;
      metaRating: string;
      reviews: Review[];
    };
    news: {
      heroImage?: string;
      articles: NewsArticle[];
    };
  };
  products: {
    heroImage: string;
    explorer: {
      intro: string;
      categories: ProductCategory[];
    };
  };
  about: {
    heroImage: string;
    heroImages?: string[];
    intro: string[];
    productRanges: AboutRange[];
    excellenceIntro: string;
    excellenceItems: IconBullet[];
    servicePoints: string[];
    serviceImage: string;
    serviceCheckIcon: string;
    wholesaleImage: string;
    wholesaleCtaIcon: string;
    wholesaleTitle: string[];
    wholesaleCopy: string;
    galleryImages?: (string | MediaItem)[];
    certifications: { src: string; alt: string }[];
  };
  makeInIndia: {
    heroImage: string;
    heroVideo?: string;
    heroVideoPoster?: string;
    lionImage: string;
    verifiedIcon: string;
    factoryImage: string;
    factoryVideo?: string;
    factoryVideoPoster?: string;
    introTitle: string;
    introCopy: string;
    builtTitle: string;
    builtCopy: string;
    strengthCards: { label: string; red: boolean }[];
    brandLogos: string[];
    innovationCards: { src: string; caption: string }[];
    infrastructure: {
      headOffice: string[];
      authorizedDealer: string[];
      warehouses: string[][];
      manufacturing: string[][];
    };
  };
  contact: {
    heroImage: string;
    supportFormImage: string;
    contacts: ContactMethod[];
    faqs: FAQ[];
  };
  dealers: {
    heroImage: string;
    enquireFormImage: string;
    partnerCards: PartnerCard[];
    steps: DealerStep[];
  };
  footer: {
    logo: string;
    description: string;
    promises: FooterPromise[];
    quickLinks: FooterLink[];
    usefulLinks: FooterLink[];
    policyLinks: FooterLink[];
    openingHoursLabel: string;
    openingHours: string[];
    gemLogo: string;
    indiamartLogo: string;
    copyright: string;
  };
};

export const fallbackSiteContent: SiteContent = {
  visitStore: fallbackVisitStore,
  launchVideo: "",
  home: {
    hero: {
      image: "/hero.jpg",
      badge: "Driven by Power and Durability",
      title: ["Quality Tools.", "Proven Performance"],
      description:
        "High-performance tools engineered for precision, durability, and professionals who demand excellence. Tools engineered for precision, durability.",
    },
    stats: {
      metrics: [
        "30 Years Of Experience",
        "1Million+ Happy Customers",
        "Authorized Dealer For All Top Brands",
      ],
    },
    aboutImage: "https://www.figma.com/api/mcp/asset/98c101c8-5c7c-410c-a11a-9fee7afa3e0d",
    clientLogos: [
      "https://www.figma.com/api/mcp/asset/5df8ef54-c508-4d18-ab4c-402ca3010d27",
      "https://www.figma.com/api/mcp/asset/df884043-3d81-4263-b544-c2222f44fdbc",
      "https://www.figma.com/api/mcp/asset/181c7f5a-71bc-496c-bef7-8e4fde321de0",
      "https://www.figma.com/api/mcp/asset/e77e97e0-389c-4c6b-8ff2-d6ed663e280b",
      "https://www.figma.com/api/mcp/asset/8217d3b2-763f-4134-a091-9fc71681c411",
      "https://www.figma.com/api/mcp/asset/ca55ec05-232f-4ff2-b41a-11289d228dc8",
      "https://www.figma.com/api/mcp/asset/ff45c2bb-ec67-4e7d-9f94-fd24d64edeb4",
      "https://www.figma.com/api/mcp/asset/d230ae60-54a4-4330-b016-bc9894723ed7",
      "https://www.figma.com/api/mcp/asset/fba406d1-1c95-4e4d-a6dd-16e583288d89",
      "https://www.figma.com/api/mcp/asset/ea01525e-67a5-4a59-8efd-7f3b110a7fde",
      "https://www.figma.com/api/mcp/asset/ef195d27-3a9e-403f-aeb2-18e1dc4aa56e",
      "https://www.figma.com/api/mcp/asset/a5e843ee-3834-472e-b1ce-25c662a6ee83",
    ],
    topCategories: [
      {
        name: "POWER TOOLS",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/2ec76b9c-0319-4ebd-b52e-f5712c750d0f",
      },
      {
        name: "CORDLESS TOOLS",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/8c1eadbc-207c-4e33-a3c3-9e0f34712a68",
      },
      {
        name: "AGRICULTURAL",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/045dd92d-1f63-4591-bf55-a4e541173cb6",
      },
      {
        name: "AIRLESS PAINT SPRAYER",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/8529ecec-aa17-42b3-8db9-3689f99820fa",
      },
      {
        name: "PRESSURE WASHER",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/c4c06bf6-da07-47dd-9f82-ac6ddaac69d6",
      },
      {
        name: "VACUUM CLEANER",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/988746b6-c14f-4a53-bf56-c5030a17f89f",
      },
      {
        name: "AIR COMPRESSOR",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/1c00cf5c-9d34-4dc8-80d1-f481662f76d9",
      },
      {
        name: "WELDING MACHINE",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/725cd5bb-70e6-4eed-b447-3b11f6292769",
      },
      {
        name: "HYDRAULIC & MACHINE",
        desc: "High-performance tools crafted for power, control, and long-lasting reliability.",
        image: "https://www.figma.com/api/mcp/asset/a7d03911-9fff-4109-a774-05628b316f13",
      },
    ],
    productShowcase: [
      {
        media: { type: "image", url: "https://www.figma.com/api/mcp/asset/fdee9613-ae6b-473f-aefb-950db720e844" },
        badge: "https://www.figma.com/api/mcp/asset/4ad5d8ab-32d3-48b0-91b4-f434b0e44e8d",
        heading: ["Powerful", "Impact, Drilling", "With Precision"],
        description:
          "The TorqueMax D550 Impact Drill is a powerful and versatile tool designed for precision drilling across wood, metal, and masonry. With its robust motor and ergonomic design, it ensures smooth operation, making it ideal for both professional contractors and home users.",
        productName: "TorqueMax D550 Impact Drill",
      },
      {
        media: { type: "image", url: "https://www.figma.com/api/mcp/asset/65fdccdb-ded2-4dfe-a613-e0990eb99802" },
        badge: "https://www.figma.com/api/mcp/asset/c1fc79bb-2718-49a3-aa1d-dc8b4be8fa15",
        heading: ["High-Speed Grinding", "Power With", "Precision"],
        description:
          "The GrindForce G900 Angle Grinder is built for high-performance cutting, grinding, and polishing tasks. Designed with a powerful motor and ergonomic grip, it delivers precision and control for both professional and heavy-duty applications.",
        productName: "GrindForce G900 Angle Grinder",
      },
      {
        media: { type: "image", url: "https://www.figma.com/api/mcp/asset/12fcdfdf-9c5e-4c3e-8d99-a585093cadc0" },
        heading: ["Powerful Wet & Dry Cleaning", "For A Spotless Space Every Time"],
        description: "",
        productName: "CleanForce V1200 Wet & Dry Vacuum Cleaner",
      },
    ],
    productHighlights: [
      { media: { type: "image", url: "https://www.figma.com/api/mcp/asset/20e4adde-7411-421e-b1ee-ce596a3622e2" }, alt: "Product highlight 1" },
      { media: { type: "image", url: "https://www.figma.com/api/mcp/asset/65fdccdb-ded2-4dfe-a613-e0990eb99802" }, alt: "Product highlight 2" },
      { media: { type: "image", url: "https://www.figma.com/api/mcp/asset/8a36dc6a-bc0e-4577-8e58-e80099ead577" }, alt: "Product highlight 3" },
      { media: { type: "image", url: "https://www.figma.com/api/mcp/asset/4a7b6d6e-e8a7-4769-8d02-ad309f5c5999" }, alt: "Product highlight 4" },
      { media: { type: "image", url: "https://www.figma.com/api/mcp/asset/14e7ac87-eca2-4389-bf50-783260c38018" }, alt: "Product highlight 5" },
      { media: { type: "image", url: "https://www.figma.com/api/mcp/asset/4c5dbb1c-ce66-4849-b5eb-74fa86079ce9" }, alt: "Product highlight 6" },
    ],
    testimonials: {
      heroPhoto: "https://www.figma.com/api/mcp/asset/6099c165-0607-4f89-b8f0-31bc7f2694a2",
      googleImage: "https://www.figma.com/api/mcp/asset/37de127e-260e-47d8-b14f-1a15634c008f",
      metaImage: "https://www.figma.com/api/mcp/asset/4bbfa2e4-f671-4a8d-b46f-310db58d6c67",
      heroMetric: "1 Million +",
      heroMetricLabel: "Happy Customers",
      googleRating: "4.9",
      metaRating: "4.5",
      reviews: [
        {
          company: "CARE CARE STUDIO",
          text: '"I have been using the heavy-duty pressure washer from Global Power, made in India, since 2018. All five of my units are running successfully in Kollam district. I am highly satisfied with the performance, and many of my friends are also using the same brand."',
          author: "24 Auto Detailing",
          location: "Kollam, Kerala",
          avatar: "https://www.figma.com/api/mcp/asset/d1b7132b-2d62-4b3d-a4c2-f42d2c0571f5",
        },
        {
          company: "CARE CARE STUDIO",
          text: "I have been used global power's Hydraulic hose crimping machine for hose crimping services. The machine quality was good. Affordable pricing. Highly durable. Really satisfied with the performance of the machine.",
          author: "Nextgen hydraulics",
          location: "Coimbatore, tamilnadu",
          avatar: "https://www.figma.com/api/mcp/asset/ecc49bc4-48c0-4fc2-84e2-6a096798b374",
        },
        {
          company: "AIRPORT RUNMAY MARKING CONTRACTOR",
          text: '"I am one of the leading airport line markers in South India and highly satisfied with the Global Power paint sprayer. It is affordably priced, highly durable, and performs better compared to other overpriced brands I have used."',
          author: "JP Enterprises",
          location: "Tirunelveli, Tamilnadu",
          avatar: "https://www.figma.com/api/mcp/asset/de2e98a3-13d8-4fcd-aedd-7d2eedff2a90",
        },
      ],
    },
    news: {
      heroImage: "https://www.figma.com/api/mcp/asset/2e81f454-ebab-4c4e-af0d-a549eee69ef4",
      articles: [
        {
          slug: "new-range-18v-power-tools-launched",
          date: "26 March 2026",
          title: "New Range of 18V Power Tools Launched",
          excerpt: "Regular maintenance not only improves performance but also extends the lifespan of your tools.",
          image: "https://www.figma.com/api/mcp/asset/2e81f454-ebab-4c4e-af0d-a549eee69ef4",
          source: "Global Power",
          sideImagesAfterSection: 1,
          tags: ["Product Launch", "18V", "Cordless"],
          content: [
            "In today's fast-paced industrial environment, productivity, precision, and safety are directly linked to the quality of tools used on the job. Whether you're managing a manufacturing facility, construction site, fabrication workshop, or maintenance department, choosing the right power tool can significantly impact efficiency, operational costs, and project outcomes.",
            "With countless models, specifications, and brands available in the market, selecting the ideal power tool can be challenging. This guide will help you understand the essential factors to consider before investing in industrial-grade power tools.",
          ],
          sections: [
            {
              heading: "Why Choosing the Right Tool Matters",
              paragraphs: [
                "Industrial projects demand reliability, consistency, and durability. Using an underpowered or inappropriate tool can lead to:",
              ],
              bullets: [
                "Reduced productivity",
                "Increased equipment downtime",
                "Higher maintenance costs",
                "Poor-quality workmanship",
                "Workplace safety risks",
                "Faster tool wear and replacement",
              ],
              closingParagraphs: [
                "Investing in the right equipment ensures smoother operations and long-term cost savings.",
              ],
            },
            {
              heading: "Understand Your Application Requirements",
              paragraphs: [
                "Before comparing brands and specifications, clearly define the intended application.",
                "Consider These Questions:",
              ],
              bullets: [
                "What material will you be working with?",
                "How frequently will the tool be used?",
                "Is the work light-duty, medium-duty, or heavy-duty?",
                "Will the tool operate indoors or outdoors?",
                "Does the project require precision or speed?",
              ],
            },
            {
              heading: "Prioritize Safety Features",
              paragraphs: [
                "Safety should never be compromised.",
                "Essential Safety Features",
              ],
              checkmarks: [
                "Anti-kickback protection",
                "Overload protection",
                "Soft start technology",
                "Emergency stop functions",
                "Dust extraction compatibility",
                "Vibration reduction systems",
              ],
            },
            {
              paragraphs: [
                "Selecting the right power tool is more than just comparing specifications — it is about finding a solution that improves productivity, safety, and long-term operational efficiency. By carefully evaluating your application requirements, power needs, durability, ergonomics, and service support, you can make a smarter investment that delivers reliable performance for years to come.",
                "Whether you're equipping a workshop, upgrading a construction site, or expanding industrial operations, choosing the right power tools today will directly influence the success of your projects tomorrow.",
              ],
            },
          ],
        },
        {
          slug: "maintenance-tips-extend-tool-lifespan",
          date: "26 Mar 2026",
          title: "Top Maintenance Tips to Extend Tool Lifespan",
          excerpt: "Regular maintenance not only improves performance but also extends the lifespan of your tools.",
          image: "https://www.figma.com/api/mcp/asset/a0f8e71d-e594-4115-909f-4c0258b1572c",
          tags: ["Tips", "Maintenance", "Care"],
          content: [
            "Investing in quality power tools is only half the equation — keeping them in peak condition is what separates tools that last a decade from those that fail within months. At Global Power Tools, we've compiled the most impactful maintenance habits from our 30+ years of experience in the industry.",
            "The simplest and most overlooked habit is cleaning your tools after every use. Dust, wood chips, metal shavings, and moisture are the primary enemies of precision machinery. Use a soft brush or compressed air to clear ventilation slots, and wipe external surfaces with a dry cloth. Never use water directly on power tools.",
            "Lubrication is critical for moving parts such as chucks, gears, and saw blades. Apply the manufacturer-recommended lubricant at the specified intervals. Over-lubrication is just as harmful as under-lubrication — follow the maintenance schedule in your tool's user manual.",
            "For cordless tools, battery care is paramount. Avoid fully discharging lithium-ion batteries; instead, charge them when they reach 20–30% capacity. Store batteries at room temperature and never leave them on the charger indefinitely. A well-maintained battery can last three to five years before replacement is needed.",
            "Inspect all fasteners, guards, and safety mechanisms before each use. Replace worn blades, discs, or bits promptly — a dull cutting edge forces the motor to work harder, accelerating wear. Check power cables and plugs on corded tools for fraying, cracks, or loose connections.",
            "When in doubt, bring your tools to a certified Global Power Tools service centre. Our trained technicians carry out full diagnostics, bearing replacements, and calibration to restore your tools to factory specification. Preventative servicing twice a year can significantly reduce the total cost of ownership.",
          ],
        },
        {
          slug: "global-power-tools-dealer-network-expansion",
          date: "26 Mar 2026",
          title: "Global Power Tools Expands Dealer Network Across South India",
          excerpt: "We are strengthening our presence across South India with new authorised dealer partnerships.",
          image: "https://www.figma.com/api/mcp/asset/90f173bc-e439-414a-9e28-539e2d62f61e",
          tags: ["Dealers", "Expansion", "South India"],
          content: [
            "Global Power Tools is accelerating its growth across South India with a focused initiative to onboard new authorised dealers in Tier-2 and Tier-3 cities. This expansion is part of our long-term strategy to bring professional-grade tools within reach of every contractor, fabricator, and craftsperson across the region.",
            "We have already established strong footholds in Kerala, Tamil Nadu, Karnataka, Andhra Pradesh, and Telangana. With the new dealer programme, we aim to add over 50 new authorised outlets within the next 12 months, supported by our dedicated dealer relations team and robust logistics network.",
            "Our authorised dealers receive comprehensive support including product training, marketing collateral, demo units, and preferential pricing. The dealer portal provides real-time inventory visibility, order tracking, and access to technical documentation — equipping our partners with everything they need to serve customers confidently.",
            "Becoming a Global Power Tools dealer is more than a business opportunity — it is a partnership built on trust and shared commitment to quality. We work closely with each dealer to understand local market needs and tailor our product mix accordingly, ensuring the right tools reach the right customers.",
            "If you are a hardware retailer, industrial supplier, or contractor with an established customer base, we invite you to explore the Global Power Tools dealer programme. Connect with us through our Dealers Connect page to receive a detailed prospectus and speak with our regional sales manager for your area.",
          ],
        },
        {
          slug: "choosing-right-grinder-for-your-work",
          date: "20 Mar 2026",
          title: "How to Choose the Right Grinder for Your Work",
          excerpt: "From angle grinders to bench grinders — understanding which tool fits your application saves time and money.",
          image: "https://www.figma.com/api/mcp/asset/90f173bc-e439-414a-9e28-539e2d62f61e",
          tags: ["Buying Guide", "Grinders", "Tips"],
          content: [
            "Grinders are among the most versatile and widely used power tools across industries ranging from metal fabrication and construction to stone masonry and automotive repair. However, choosing the wrong grinder for your application can lead to poor results, premature tool wear, and safety hazards.",
            "Angle grinders are the workhorses of the grinder family. Available in disc sizes from 100mm to 230mm, they handle cutting, grinding, polishing, and sanding across metal, concrete, tile, and stone. For most contractors, a 115mm or 125mm angle grinder covers the majority of tasks, while larger 230mm models are suited for heavy cutting in structural steel or masonry.",
            "Bench grinders are fixed tools designed for precision sharpening and shaping. They are ideal for sharpening chisels, drill bits, and lathe tools, as well as deburring metal workpieces. When selecting a bench grinder, consider wheel diameter, RPM rating, and motor power relative to the hardness of materials you will be working with.",
            "Die grinders are compact, high-speed rotary tools used for detailed grinding, carving, and polishing in confined spaces. They are popular in automotive bodywork, mould making, and fine metalwork. Pneumatic die grinders offer higher sustained power for continuous use, while electric models provide the convenience of plug-in operation.",
            "Always match the grinding disc or wheel to the material and the rated RPM of your grinder. Using a disc rated below your tool's maximum RPM is extremely dangerous. Invest in quality discs with proper safety ratings — the cost is negligible compared to the cost of an injury or a ruined workpiece.",
            "Global Power Tools offers a curated range of angle grinders, bench grinders, and accessories backed by our service network. Our product specialists can help you identify the right specification for your specific application — reach out to your nearest dealer or contact us directly.",
          ],
        },
      ],
    },
  },
  products: {
    heroImage: "https://www.figma.com/api/mcp/asset/9cf0467a-bbd4-46c9-8457-b411b5f6f435",
    explorer: {
      intro:
        "Engineered for performance, built for durability — discover tools designed for every level of work, from everyday tasks to industrial applications.",
      categories: [
        {
          name: "POWER TOOLS",
          heroImage: "https://www.figma.com/api/mcp/asset/34b581f4-d203-4c10-95df-51bf01501f4f",
          heading: ["Precision Tools,", "Powerful Results."],
          desc1:
            "Our extensive range of power tools is engineered to elevate your projects, from simple DIY tasks to complex professional endeavors.",
          desc2:
            "Each tool embodies a fusion of cutting-edge technology and reliable performance, designed to empower your skills and make your work effortless. Whether you're a seasoned professional or a weekend warrior, our power tools are your trusted companions in achieving excellence.",
          subProducts: [
            { title: "Blowers & Heat Guns", desc: "Precision tools for efficient air and heat control in every project.", img: "https://www.figma.com/api/mcp/asset/9128309f-3ef0-40c0-8daf-2d217f20d623" },
            { title: "Rotary & Demolition", desc: "Precision tools for every drilling task, from DIY projects to industrial applications.", img: "https://www.figma.com/api/mcp/asset/9365d131-e14c-43be-abc9-f460f8cdcd6d" },
            { title: "Grinders & Cutters", desc: "Precision tools for every cutting task, from DIY projects to industrial applications.", img: "https://www.figma.com/api/mcp/asset/de609e52-533f-440c-bc55-0d736134757b" },
            { title: "Sanders & Polishers", desc: "Precision tools for every finishing task, from DIY projects to industrial applications.", img: "https://www.figma.com/api/mcp/asset/21aed5c1-df21-4687-9900-e5b06dbe4837" },
            { title: "Electric Drills", desc: "Reliable drills engineered for precision boring in wood, metal, and masonry.", img: "https://www.figma.com/api/mcp/asset/7deced7f-787c-4f87-887f-6809e16cc9bf" },
          ],
        },
        {
          name: "CORDLESS TOOLS",
          heroImage: "https://www.figma.com/api/mcp/asset/5e1a3d6c-aee3-486d-861f-6d9cd0f127ea",
          heading: ["Unleash Mobility", "and Power."],
          desc1:
            "Our cordless tools are engineered to deliver maximum performance without the constraint of a cord, giving you complete freedom on any job site.",
          desc2:
            "Powered by advanced lithium-ion batteries, each tool offers extended runtime and consistent power output from the first use to the last.",
          subProducts: [
            { title: "Cordless Drills", desc: "Unleash mobility and power with our versatile, cord-free drilling solutions.", img: "https://www.figma.com/api/mcp/asset/34d3e8c4-8a89-4946-8ed6-1a94f8a2ac9d" },
            { title: "Wrench", desc: "High-torque cordless wrenches built for fastening and loosening in tight spaces.", img: "https://www.figma.com/api/mcp/asset/2b23df91-5956-4b0b-880e-d16603692cf8" },
            { title: "Cutting Tools", desc: "Cordless cutting tools delivering clean, precise cuts with maximum freedom.", img: "https://www.figma.com/api/mcp/asset/dc984fe0-2aec-499f-8ee5-e8d97a3d040b" },
            { title: "Garden Tools", desc: "Battery-powered garden tools for effortless outdoor maintenance.", img: "https://www.figma.com/api/mcp/asset/a8585d0c-8d75-45ca-b739-cf72dfeb9317" },
            { title: "Agricultural Tools", desc: "Cordless agricultural tools engineered for farm and field applications.", img: "https://www.figma.com/api/mcp/asset/f655521c-7c1e-4cef-9196-dff97ea9fb52" },
          ],
        },
        {
          name: "AGRICULTURAL",
          heroImage: "https://www.figma.com/api/mcp/asset/3c43a981-fe00-4746-82cc-40cb856a3720",
          heading: ["Power for", "the Field."],
          desc1:
            "Our agricultural tools are built for the demands of farm and field work, combining durability and efficiency for every outdoor application.",
          desc2:
            "From brush cutters to water pumps, each product is designed to handle the rigours of agricultural use season after season.",
          subProducts: [
            { title: "Brush Cutter & Chain Saw", desc: "Heavy-duty brush cutters and chain saws for efficient land clearing.", img: "https://www.figma.com/api/mcp/asset/ebde1cd4-0f56-4b0a-bae3-3af42e35a2db" },
            { title: "Water Pump", desc: "Reliable water pumps for irrigation, drainage, and agricultural water management.", img: "https://www.figma.com/api/mcp/asset/7a5c2798-e4d1-4949-802d-4ac4f4c4b082" },
            { title: "Sprayer Pump", desc: "High-efficiency sprayer pumps for pesticides, fertilizers, and crop protection.", img: "https://www.figma.com/api/mcp/asset/b793551b-1f91-4034-96e6-8864b62e648e" },
          ],
        },
        {
          name: "AIRLESS PAINT SPRAYER",
          heroImage: "https://www.figma.com/api/mcp/asset/3c43a981-fe00-4746-82cc-40cb856a3720",
          heading: ["Perfect Finish,", "Every Time."],
          desc1:
            "Our airless paint sprayers deliver a professional-quality finish efficiently and evenly across any surface, large or small.",
          desc2:
            "Built for both domestic and industrial use, they reduce paint wastage and cut application time significantly compared to traditional methods.",
          subProducts: [
            { title: "Sprayer Pump", desc: "Precision sprayer pumps delivering uniform paint application at high speed.", img: "https://www.figma.com/api/mcp/asset/b793551b-1f91-4034-96e6-8864b62e648e" },
            { title: "Water Pump", desc: "High-pressure water transfer pumps for industrial and commercial use.", img: "https://www.figma.com/api/mcp/asset/7a5c2798-e4d1-4949-802d-4ac4f4c4b082" },
            { title: "Brush Cutter & Chain Saw", desc: "Professional equipment for clearing and surface preparation before painting.", img: "https://www.figma.com/api/mcp/asset/ebde1cd4-0f56-4b0a-bae3-3af42e35a2db" },
          ],
        },
        {
          name: "PRESSURE WASHER",
          heroImage: "https://www.figma.com/api/mcp/asset/20f76391-8133-4b13-aa17-c7eec422dee3",
          heading: ["Clean Power,", "Mighty Force."],
          desc1:
            "Our pressure washers combine high-pressure output with intelligent design, making even the toughest cleaning jobs fast and effortless.",
          desc2:
            "Available in domestic, semi-commercial, and industrial variants, there is a model suited for every scale of operation.",
          subProducts: [
            { title: "Domestic", desc: "Compact pressure washers for home and garden cleaning with ease.", img: "https://www.figma.com/api/mcp/asset/7baba63f-8e9e-4321-8a8d-0e9865144015" },
            { title: "Semi Commercial", desc: "Mid-range pressure washers built for regular professional cleaning tasks.", img: "https://www.figma.com/api/mcp/asset/ce5b4d79-e581-4026-bc91-e9bd5f328208" },
            { title: "Industrial", desc: "Heavy-duty industrial washers for large-scale and demanding cleaning operations.", img: "https://www.figma.com/api/mcp/asset/8324c512-d7d5-4eea-ae04-e1b43013e295" },
            { title: "Brush Cutter & Chain Saw", desc: "Powerful outdoor equipment paired for complete site maintenance.", img: "https://www.figma.com/api/mcp/asset/9212d71c-041e-423e-96ba-91f6f14eb06d" },
          ],
        },
        {
          name: "VACUUM CLEANER",
          heroImage: "https://www.figma.com/api/mcp/asset/064306f5-0803-49fd-9b95-d34844310e38",
          heading: ["Clean Space,", "Clear Mind."],
          desc1:
            "Our vacuum cleaners are engineered for powerful, consistent suction across every surface type, from fine dust to large debris.",
          desc2:
            "Whether for home, auto detailing, or industrial workshops, we offer models built to handle the demands of every environment.",
          subProducts: [
            { title: "Domestic", desc: "Quiet and efficient vacuum cleaners designed for everyday home use.", img: "https://www.figma.com/api/mcp/asset/01149254-6100-491b-8c55-163da18f1017" },
            { title: "Heavy Duty", desc: "Industrial-grade vacuum cleaners for construction sites and workshops.", img: "https://www.figma.com/api/mcp/asset/e5433a3d-07fd-41e9-b038-ee7c31f6a680" },
            { title: "Foam Machine", desc: "Foam cleaning machines for deep auto detailing and surface treatment.", img: "https://www.figma.com/api/mcp/asset/26b4db30-597e-4340-952c-52d3cc0be581" },
          ],
        },
        {
          name: "AIR COMPRESSOR",
          heroImage: "https://www.figma.com/api/mcp/asset/7db79a95-ec74-4207-a5d0-f63f43c3d5e0",
          heading: ["Compressed Power,", "Unlimited Possibilities."],
          desc1:
            "Our air compressors deliver reliable, consistent compressed air for a wide range of pneumatic tools and industrial systems.",
          desc2:
            "From portable direct-drive units to heavy-duty screw compressors, we have the right solution for every need.",
          subProducts: [
            { title: "Direct Drive", desc: "Direct drive compressors offering consistent pressure for all pneumatic tools.", img: "https://www.figma.com/api/mcp/asset/43c1a3c0-205f-4fb5-940c-7a9cda5829ea" },
            { title: "Oil Free", desc: "Oil-free compressors for clean air in medical, food, and sensitive applications.", img: "https://www.figma.com/api/mcp/asset/e5433a3d-07fd-41e9-b038-ee7c31f6a680" },
            { title: "Belt Drive", desc: "Belt drive compressors for smooth, low-noise operation in workshops.", img: "https://www.figma.com/api/mcp/asset/94c89980-58a2-483b-8ace-cf3cb9d8013b" },
            { title: "Engine Drive", desc: "Engine-powered compressors for remote job sites without power access.", img: "https://www.figma.com/api/mcp/asset/94c89980-58a2-483b-8ace-cf3cb9d8013b" },
            { title: "Screw Air", desc: "Rotary screw compressors for continuous, high-volume industrial air supply.", img: "https://www.figma.com/api/mcp/asset/43c1a3c0-205f-4fb5-940c-7a9cda5829ea" },
          ],
        },
        {
          name: "WELDING MACHINE",
          heroImage: "https://www.figma.com/api/mcp/asset/b7e95974-d8f2-434e-b2f6-cd760a32dfbe",
          heading: ["Precision Welding,", "Professional Grade."],
          desc1:
            "Our welding machines deliver precise arc control and consistent output, trusted by professionals across fabrication, construction, and manufacturing.",
          desc2:
            "From MIG and TIG to MMA and plasma cutting, our range covers every welding process with industry-grade reliability.",
          subProducts: [
            { title: "MIG", desc: "MIG welders for fast, clean welds on steel, stainless, and aluminium.", img: "https://www.figma.com/api/mcp/asset/0a1319f6-7ba0-4b49-a1a9-d4132584f5ec" },
            { title: "TIG", desc: "TIG welders for precise, high-quality welds on thin and exotic materials.", img: "https://www.figma.com/api/mcp/asset/66d3e040-6478-49b5-b212-673921e5271a" },
            { title: "MMA", desc: "MMA stick welders offering robust performance in all field conditions.", img: "https://www.figma.com/api/mcp/asset/0a1319f6-7ba0-4b49-a1a9-d4132584f5ec" },
            { title: "Plasma Cut", desc: "Plasma cutters delivering fast, clean cuts through any conductive metal.", img: "https://www.figma.com/api/mcp/asset/0a1319f6-7ba0-4b49-a1a9-d4132584f5ec" },
          ],
        },
        {
          name: "HYDRAULIC & MACHINE",
          heroImage: "https://www.figma.com/api/mcp/asset/34b581f4-d203-4c10-95df-51bf01501f4f",
          heading: ["Industrial Power,", "Hydraulic Precision."],
          desc1:
            "Our hydraulic and machine tools are built for demanding industrial environments where precision and power are non-negotiable.",
          desc2:
            "Engineered to handle the heaviest loads and most complex tasks, they deliver consistent performance across long-term heavy-duty operations.",
          subProducts: [
            { title: "Hydraulic Jack", desc: "Heavy-duty hydraulic jacks for safe vehicle lifting and industrial use.", img: "https://www.figma.com/api/mcp/asset/9365d131-e14c-43be-abc9-f460f8cdcd6d" },
            { title: "Bench Grinder", desc: "Precision bench grinders for sharpening, shaping, and deburring metal.", img: "https://www.figma.com/api/mcp/asset/de609e52-533f-440c-bc55-0d736134757b" },
            { title: "Drill Press", desc: "Accurate drill presses for consistent, repeatable hole boring in any material.", img: "https://www.figma.com/api/mcp/asset/7deced7f-787c-4f87-887f-6809e16cc9bf" },
            { title: "Hose Crimping", desc: "Hydraulic hose crimping machines for reliable high-pressure hose fabrication.", img: "https://www.figma.com/api/mcp/asset/9128309f-3ef0-40c0-8daf-2d217f20d623" },
          ],
        },
      ],
    },
  },
  about: {
    heroImage: "https://www.figma.com/api/mcp/asset/2908a6e8-b1af-414c-8556-0b1bfc6739d3",
    intro: [
      "Global India Power is a trusted name in the power tools industry, known for delivering durable, efficient, and performance-driven solutions. From small workshops to large-scale industrial operations, we cater to a wide spectrum of customers who rely on us for precision tools and dependable service.",
      "Our strength lies in combining global standards with local expertise, ensuring every product meets the demands of real-world applications. With over three decades of industry experience, we have built a reputation for quality, reliability, and exceptional customer service.",
      "We are committed to supporting industries across Kerala and South India with a comprehensive range of power tools, spare parts, and after-sales service — making us the preferred partner for professionals and businesses alike.",
    ],
    productRanges: [
      {
        title: "ECNO RANGE",
        description: "Cost-effective solutions for everyday use, perfect for small businesses and entry-level users without compromising on reliability.",
        image: "https://www.figma.com/api/mcp/asset/092d3cdc-b1ce-4da9-8de7-1b4b65ffecff",
      },
      {
        title: "PRIME RANGE",
        description: "Balanced performance and durability, ideal for regular professional use with enhanced efficiency and output.",
        image: "https://www.figma.com/api/mcp/asset/59ac130c-82f5-4091-ae0e-d001fcb7af45",
      },
      {
        title: "PROFESSIONAL GRADE",
        description: "Engineered for heavy-duty industrial applications, delivering superior power, precision, and long-lasting performance under demanding conditions.",
        image: "https://www.figma.com/api/mcp/asset/428ac676-1721-4237-b8a8-5ee3b1803be6",
      },
    ],
    excellenceIntro:
      "Innovation is at the heart of everything we do. Our dedicated Production and Research & Development team continuously works to improve product quality, efficiency, and safety.",
    excellenceItems: [
      { icon: "https://www.figma.com/api/mcp/asset/6cb1d6ef-ac13-4d7c-a389-4fd13619622f", title: "Advanced manufacturing processes" },
      { icon: "https://www.figma.com/api/mcp/asset/a561ff66-35a7-4d4c-8ecb-4deab5339858", title: "Continuous product testing and refinement" },
      { icon: "https://www.figma.com/api/mcp/asset/d3691a68-fe14-432a-909d-3db465bad2e6", title: "Focus on durability and performance" },
      { icon: "https://www.figma.com/api/mcp/asset/e531de68-7fad-4a68-9753-1b589a23f69c", title: "Adoption of the latest technology" },
    ],
    servicePoints: [
      "Quick Repair & Maintenance",
      "Preventive Maintenance Plans",
      "Tool Diagnostics & Inspection",
      "Wide Inventory Availability",
    ],
    serviceImage: "https://www.figma.com/api/mcp/asset/bc84b569-4a11-46dc-9134-fa67206dfa41",
    serviceCheckIcon: "https://www.figma.com/api/mcp/asset/ea14a11c-8076-4653-a995-2527bcc0fe14",
    wholesaleImage: "https://www.figma.com/api/mcp/asset/82ec1148-1156-4623-8764-dd14a7e61b2e",
    wholesaleCtaIcon: "https://www.figma.com/api/mcp/asset/595b8be1-1e89-4c64-be72-73e8e7e63156",
    wholesaleTitle: ["Wholesale Supply", "Leaders in South India"],
    wholesaleCopy:
      "Global India Power proudly stands as one of the largest wholesale suppliers of power tools in South India. Our extensive distribution network and strong partnerships enable us to serve dealers, retailers, and businesses at scale.",
    certifications: [
      { src: "https://www.figma.com/api/mcp/asset/d6f811fc-50f1-436f-bcf7-e8cb461a7105", alt: "Certifications" },
      { src: "https://www.figma.com/api/mcp/asset/9af70655-c342-45e9-91c4-592889ad6978", alt: "ISO Certification" },
      { src: "https://www.figma.com/api/mcp/asset/ef1607a9-f673-449a-87e2-8530f0645a03", alt: "Government e-Marketplace" },
      { src: "https://www.figma.com/api/mcp/asset/71f61815-6b07-408d-8bad-5b61c15bcf5d", alt: "IndiaMART Member" },
    ],
  },
  makeInIndia: {
    heroImage: "https://www.figma.com/api/mcp/asset/263f29fd-d727-4757-aa97-9e18e32ba0c1",
    lionImage: "https://www.figma.com/api/mcp/asset/f9d0777c-7e6d-4494-8662-3e35d7e08988",
    verifiedIcon: "https://www.figma.com/api/mcp/asset/ec1afd10-6c7b-473a-80b3-c355acf4b427",
    factoryImage: "https://www.figma.com/api/mcp/asset/20f5d085-c064-4700-b4a5-7624f8dc003f",
    introTitle: "Engineering India's Industrial Future",
    introCopy:
      "At Global India Power Tools Company, the spirit of Make in India is deeply integrated into our manufacturing, innovation, and supply chain ecosystem. We are committed to building high-performance industrial products and power solutions that are designed, assembled, and supported in India with uncompromised quality standards.",
    builtTitle: "Proudly Built in India",
    builtCopy:
      "Global India Power Tools Company focuses on delivering industrial-grade products manufactured and assembled through a robust local production network. Our facilities are equipped to handle large-scale production requirements while maintaining precision, durability, and performance.",
    strengthCards: [
      { label: "Own Fabrication and Assembly Facilities", red: true },
      { label: "High-Quality Powder Coating Systems", red: false },
      { label: "Customized Manufacturing for Industrial Applications", red: true },
      { label: "Quality-Focused Production Workflow", red: false },
      { label: "Large-Scale Industrial Product Capabilities", red: true },
      { label: "Reliable Testing and Inspection Procedures", red: false },
    ],
    brandLogos: [
      "https://www.figma.com/api/mcp/asset/bfeed4df-c024-4c03-8b4b-2975acc92710",
      "https://www.figma.com/api/mcp/asset/b8184896-94d6-4783-9dd7-a2ff7eb39289",
      "https://www.figma.com/api/mcp/asset/2767df14-b99b-4952-b90f-85c9730615bd",
      "https://www.figma.com/api/mcp/asset/62a8bbcb-43d6-42b9-9ef1-145c093fb9b5",
      "https://www.figma.com/api/mcp/asset/9558faed-5eb7-433d-a979-43e22a7d30e7",
      "https://www.figma.com/api/mcp/asset/817e7229-3b7b-47c5-a4b0-e5b7a4e83104",
      "https://www.figma.com/api/mcp/asset/9054fe90-b135-4de7-af85-90fa76de85db",
      "https://www.figma.com/api/mcp/asset/11cd7b7a-b262-4d28-848f-0ba6bd0db054",
    ],
    innovationCards: [
      { src: "https://www.figma.com/api/mcp/asset/20f5d085-c064-4700-b4a5-7624f8dc003f", caption: "Dedicated R&D and innovation team" },
      { src: "https://www.figma.com/api/mcp/asset/96a606bc-29a4-4266-a40d-ff8b9bf73b3b", caption: "Experienced technicians and engineers" },
      { src: "https://www.figma.com/api/mcp/asset/b464f691-9e53-40ca-9c4e-97b88f59de9c", caption: "Product quality assurance and testing" },
      { src: "https://www.figma.com/api/mcp/asset/e2089f4e-9076-4755-a06b-18fd8721eb64", caption: "Focus on long-term operational reliability" },
    ],
    infrastructure: {
      headOffice: [
        "New India Engineering Stores",
        "42/334, Astin Tower, Ambedkar Road",
        "Near St. Mathews Church",
        "Vennala, Ernakulam – 682028",
      ],
      authorizedDealer: [
        "APK Tower, 36/240",
        "Kariyil Lane, Lisie Hospital Road",
        "Cochin – 682018",
      ],
      warehouses: [
        ["Thrissur Warehouse", "Irene Towers, 16/438B", "Kuttur P.O, Kottekkad", "Thrissur – 680013"],
        ["Thrikkakara Warehouse", "04/1924, Temple Road", "Thrikkakara – 682021"],
      ],
      manufacturing: [
        ["Kalamassery Facility", "Plot No D5, A30/1 & 12/439", "Kinfra Medical College Road", "Kalamassery – 683503"],
        ["Palakkad Facility", "KSIDC Investment Zone", "Canalpirivu, Palakkad"],
      ],
    },
  },
  contact: {
    heroImage: "https://www.figma.com/api/mcp/asset/2584ac76-34ea-4bdf-aa9c-56ce304c391b",
    supportFormImage: "https://www.figma.com/api/mcp/asset/29f5d37f-1924-4f56-bf1f-58d9b8e04b00",
    contacts: [
      {
        kind: "phone",
        label: "Connect with us",
        value: "+91 79428 02558",
        href: "tel:+917942802558",
      },
      {
        kind: "whatsapp",
        label: "Chat via WhatsApp",
        value: "+91 9876543210",
        href: "https://wa.me/919876543210",
      },
      {
        kind: "email",
        label: "Mail us on",
        value: "hello@globalpowertools.in",
        href: "mailto:hello@globalpowertools.in",
      },
      {
        kind: "map",
        label: "Visit us at",
        value: "Near, Saint Mathews Church Road VennalaPalarivattom, Ernakulam, Kerala 682028",
        href: "https://maps.google.com",
      },
    ],
    faqs: [
      { question: "What is your warranty policy?", answer: "All tools normally have 6 months guaranteed warranty.", defaultOpen: true },
      { question: "How to claim warranty?", answer: "Visit our store or contact us at +91 79428 02558 with your purchase invoice. We process claims within 3–5 working days." },
      { question: "How to find nearest service center?", answer: "Call +91 79428 02558 or email hello@globalpowertools.in and we will direct you to the nearest authorized service center." },
      { question: "How to contact for bulk orders?", answer: "Contact us with your invoice and tool details either by phone or by visiting our store in Ernakulam." },
    ],
  },
  dealers: {
    heroImage: "/DealersHero.png",
    enquireFormImage: "/DealersHero.png",
    partnerCards: [
      {
        title: "STRONG MARKET PRESENCE",
        desc: "Trusted across South India with a growing dealer network",
        red: true,
        icon: "globe",
      },
      {
        title: "WIDE PRODUCT RANGE",
        desc: "Econo, Prime & Professional-grade tools",
        red: false,
        icon: "tools",
      },
      {
        title: "ATTRACTIVE MARGINS",
        desc: "Competitive wholesale pricing for better profits",
        red: true,
        icon: "pricing",
      },
      {
        title: "SERVICE & SPARE SUPPORT",
        desc: "Dedicated after-sales and parts availability",
        red: false,
        icon: "support",
      },
    ],
    steps: [
      { n: "1.", title: "Submit Application", desc: "Fill out the dealer enquiry form" },
      { n: "2.", title: "Verification & Review", desc: "Our team evaluates your profile" },
      { n: "3.", title: "Approval & Onboarding", desc: "Get onboarded with pricing & support" },
      { n: "4.", title: "Start Selling", desc: "Begin your journey with Global India Power" },
    ],
  },
  footer: {
    logo: "/globallogo.png",
    description:
      "Global Power Tools in Kerala a leading Importer and Supplier of Power Tools .Global Power Tools in Kerala a leading Importer and Supplier of Power Tools",
    promises: [
      {
        title: "Great Value",
        copy: "Most popular brands and widest range at lowest prices.",
        icon: "value",
      },
      {
        title: "Quick & Professional Repair",
        copy: "India's most popular and secure payment gateway.",
        icon: "repair",
      },
      {
        title: "Genuine Products",
        copy: "Certified original products sourced directly from Brands",
        icon: "genuine",
      },
    ],
    quickLinks: [
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products" },
      { label: "Services", href: "/contact" },
      { label: "News", href: "/news" },
      { label: "Career", href: "#" },
      { label: "FAQ", href: "#" },
    ],
    usefulLinks: [
      { label: "Visit Card", href: "/visit-store" },
      { label: "Track Your Order", href: "#" },
      { label: "Warranty Registration", href: "#" },
      { label: "Offers and Discounts", href: "#" },
    ],
    policyLinks: [
      { label: "Warranty Instructions", href: "#" },
      { label: "Return and Refund Policy", href: "#" },
      { label: "Shipping Policy", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms and Conditions", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
    openingHoursLabel: "Opening Hours",
    openingHours: ["Monday To Saturday - 9.00 Am To 7.00 Pm"],
    gemLogo: "https://www.figma.com/api/mcp/asset/ef1607a9-f673-449a-87e2-8530f0645a03",
    indiamartLogo: "https://www.figma.com/api/mcp/asset/71f61815-6b07-408d-8bad-5b61c15bcf5d",
    copyright: "© 2026 Global Power . All Rights Reserved",
  },
};

const SANITY_QUERY =
  'coalesce(*[_type == "siteContent" && _id == "siteContent"][0], *[_type == "siteContent"][0])';

function getSanityConfig() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

  if (!projectId || !dataset) {
    return null;
  }

  return {
    projectId,
    dataset,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-01-01",
    token: process.env.SANITY_API_READ_TOKEN,
  };
}

function buildSanityImageUrl(ref: string, config: NonNullable<ReturnType<typeof getSanityConfig>>) {
  const match = ref.match(/^image-([a-zA-Z0-9]+)-(\d+x\d+)-([a-z0-9]+)$/);
  if (!match) return ref;
  const [, assetId, dimensions, format] = match;
  const base = `https://cdn.sanity.io/images/${config.projectId}/${config.dataset}/${assetId}-${dimensions}.${format}`;
  if (format === "svg") return base;
  if (format === "gif") return `${base}?fm=webp`; // animated WebP — 50-70% smaller than GIF
  return `${base}?fm=webp&w=2048&q=80`;
}

function buildSanityFileUrl(ref: string, config: NonNullable<ReturnType<typeof getSanityConfig>>) {
  const match = ref.match(/^file-([a-zA-Z0-9]+)-([a-z0-9]+)$/);
  if (!match) return ref;
  const [, assetId, extension] = match;
  const directUrl = `https://cdn.sanity.io/files/${config.projectId}/${config.dataset}/${assetId}.${extension}`;
  return extension.toLowerCase() === "pdf" ? `${directUrl}?dl=catalogue.pdf` : `/api/video?url=${encodeURIComponent(directUrl)}`;
}

function normalizeSanityValue(value: unknown, config: NonNullable<ReturnType<typeof getSanityConfig>>): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => normalizeSanityValue(item, config));
  }

  if (!value || typeof value !== "object") {
    return value;
  }

  const obj = value as Record<string, unknown>;
  const asset = obj.asset as { _ref?: string } | undefined;

  if (obj._type === "image") {
    return asset?._ref ? buildSanityImageUrl(asset._ref, config) : "";
  }

  if (obj._type === "file") {
    return asset?._ref ? buildSanityFileUrl(asset._ref, config) : "";
  }

  const normalized = Object.fromEntries(
    Object.entries(obj).map(([key, nestedValue]) => [key, normalizeSanityValue(nestedValue, config)]),
  );

  // Remap mediaItem's uploaded asset fields to the url expected by MediaItem type
  if ("imageAsset" in normalized && typeof normalized.imageAsset === "string") {
    const { imageAsset, ...rest } = normalized;
    return { ...rest, url: imageAsset };
  }
  if ("videoFile" in normalized && typeof normalized.videoFile === "string") {
    const { videoFile, ...rest } = normalized;
    return { ...rest, url: videoFile };
  }

  // Remap categoryCard slideshow items to SlideItem shape
  if (obj._type === "slideImageItem" && "image" in normalized && typeof normalized.image === "string") {
    return { type: "image", url: normalized.image };
  }
  if (obj._type === "slideVideoItem" && "video" in normalized && typeof normalized.video === "string") {
    return { type: "video", url: normalized.video };
  }

  return normalized;
}

function deepMerge<T>(base: T, override: unknown): T {
  if (!override || typeof override !== "object" || Array.isArray(override)) {
    return (override ?? base) as T;
  }

  if (!base || typeof base !== "object" || Array.isArray(base)) {
    return override as T;
  }

  const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };

  for (const [key, value] of Object.entries(override)) {
    if (Array.isArray(value)) {
      result[key] = value;
      continue;
    }

    const current = result[key];
    result[key] = deepMerge(current, value);
  }

  return result as T;
}

async function fetchSanitySiteContent(): Promise<Partial<SiteContent> | null> {
  const config = getSanityConfig();

  if (!config) {
    return null;
  }

  const baseUrl = config.token
    ? `https://${config.projectId}.api.sanity.io/v${config.apiVersion}/data/query/${config.dataset}`
    : `https://${config.projectId}.apicdn.sanity.io/v${config.apiVersion}/data/query/${config.dataset}`;

  const query = new URLSearchParams({ query: SANITY_QUERY });
  const response = await fetch(`${baseUrl}?${query.toString()}`, {
    headers: config.token ? { Authorization: `Bearer ${config.token}` } : undefined,
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as { result?: unknown };

  if (!payload.result || typeof payload.result !== "object") {
    return null;
  }

  return normalizeSanityValue(payload.result, config) as Partial<SiteContent>;
}

export const getSiteContent = cache(async () => {
  const sanityContent = await fetchSanitySiteContent().catch(() => null);
  return deepMerge(fallbackSiteContent, sanityContent);
});
