/**
 * Seed the Sanity "siteContent" singleton with the fallback content.
 *
 * Prerequisites
 * ─────────────
 * 1. Set SANITY_API_WRITE_TOKEN in .env.local
 *    (create an "Editor" token at sanity.io/manage → your project → API → Tokens)
 *
 * Run
 * ───
 *   node scripts/seed-sanity.mjs
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

// ── Load .env.local ────────────────────────────────────────────────────────
const __dir = dirname(fileURLToPath(import.meta.url));
try {
  const env = readFileSync(resolve(__dir, "../.env.local"), "utf8");
  for (const line of env.split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const key = t.slice(0, eq).trim();
    const val = t.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = val;
  }
} catch {
  // .env.local not found – rely on environment variables being set externally
}

// ── Validate env ───────────────────────────────────────────────────────────
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET   ?? "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-01-01";
const token     = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId) {
  console.error("❌  NEXT_PUBLIC_SANITY_PROJECT_ID is not set");
  process.exit(1);
}
if (!token) {
  console.error("❌  SANITY_API_WRITE_TOKEN is not set");
  console.error(`   Create an Editor token at: https://sanity.io/manage/project/${projectId}/api#tokens`);
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

// ── Key helper ─────────────────────────────────────────────────────────────
let _n = 0;
function k() { return `seed${(++_n).toString().padStart(4, "0")}`; }

// ─────────────────────────────────────────────────────────────────────────────
// Document
// ─────────────────────────────────────────────────────────────────────────────
// NOTE: Sanity image/file asset fields (imageAsset, videoFile, poster, heroImage
// etc.) are intentionally omitted here — they require a real file upload and
// cannot be set via a seed script.
// Upload them later via the Studio UI (Structure → Site Content).
// Every asset field omitted will fall back to the hardcoded values in
// lib/site-content.ts (fallbackSiteContent) until replaced via the Studio.
// ─────────────────────────────────────────────────────────────────────────────

const doc = {
  _id:   "siteContent",
  _type: "siteContent",

  // ── Home ───────────────────────────────────────────────────────────────────
  home: {
    hero: {
      badge:       "Driven by Power and Durability",
      title:       ["Quality Tools.", "Proven Performance"],
      description: "High-performance tools engineered for precision, durability, and professionals who demand excellence. Tools engineered for precision, durability.",
    },
    stats: {
      metrics: [
        "30 Years Of Experience",
        "1Million+ Happy Customers",
        "Authorized Dealer For All Top Brands",
      ],
    },
    topCategories: [
      { _key: k(), _type: "categoryCard", name: "POWER TOOLS",          desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
      { _key: k(), _type: "categoryCard", name: "CORDLESS TOOLS",       desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
      { _key: k(), _type: "categoryCard", name: "AGRICULTURAL",         desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
      { _key: k(), _type: "categoryCard", name: "AIRLESS PAINT SPRAYER",desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
      { _key: k(), _type: "categoryCard", name: "PRESSURE WASHER",      desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
      { _key: k(), _type: "categoryCard", name: "VACUUM CLEANER",       desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
      { _key: k(), _type: "categoryCard", name: "AIR COMPRESSOR",       desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
      { _key: k(), _type: "categoryCard", name: "WELDING MACHINE",      desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
      { _key: k(), _type: "categoryCard", name: "HYDRAULIC & MACHINE",  desc: "High-performance tools crafted for power, control, and long-lasting reliability." },
    ],
    productShowcase: [
      {
        _key: k(), _type: "showcasePanel",
        media:       { type: "image" },
        heading:     ["Powerful", "Impact, Drilling", "With Precision"],
        description: "The TorqueMax D550 Impact Drill is a powerful and versatile tool designed for precision drilling across wood, metal, and masonry. With its robust motor and ergonomic design, it ensures smooth operation, making it ideal for both professional contractors and home users.",
        productName: "TorqueMax D550 Impact Drill",
      },
      {
        _key: k(), _type: "showcasePanel",
        media:       { type: "image" },
        heading:     ["High-Speed Grinding", "Power With", "Precision"],
        description: "The GrindForce G900 Angle Grinder is built for high-performance cutting, grinding, and polishing tasks. Designed with a powerful motor and ergonomic grip, it delivers precision and control for both professional and heavy-duty applications.",
        productName: "GrindForce G900 Angle Grinder",
      },
      {
        _key: k(), _type: "showcasePanel",
        media:       { type: "image" },
        heading:     ["Powerful Wet & Dry Cleaning", "For A Spotless Space Every Time"],
        description: "",
        productName: "CleanForce V1200 Wet & Dry Vacuum Cleaner",
      },
    ],
    productHighlights: [
      { _key: k(), _type: "highlightItem", media: { type: "image" }, alt: "Product highlight 1" },
      { _key: k(), _type: "highlightItem", media: { type: "image" }, alt: "Product highlight 2" },
      { _key: k(), _type: "highlightItem", media: { type: "image" }, alt: "Product highlight 3" },
      { _key: k(), _type: "highlightItem", media: { type: "image" }, alt: "Product highlight 4" },
      { _key: k(), _type: "highlightItem", media: { type: "image" }, alt: "Product highlight 5" },
      { _key: k(), _type: "highlightItem", media: { type: "image" }, alt: "Product highlight 6" },
    ],
    testimonials: {
      heroMetric:      "1 Million +",
      heroMetricLabel: "Happy Customers",
      googleRating:    "4.9",
      metaRating:      "4.5",
      reviews: [
        {
          _key: k(), _type: "review",
          company:  "CARE CARE STUDIO",
          text:     '"I have been using the heavy-duty pressure washer from Global Power, made in India, since 2018. All five of my units are running successfully in Kollam district. I am highly satisfied with the performance, and many of my friends are also using the same brand."',
          author:   "24 Auto Detailing",
          location: "Kollam, Kerala",
        },
        {
          _key: k(), _type: "review",
          company:  "CARE CARE STUDIO",
          text:     "I have been used global power's Hydraulic hose crimping machine for hose crimping services. The machine quality was good. Affordable pricing. Highly durable. Really satisfied with the performance of the machine.",
          author:   "Nextgen hydraulics",
          location: "Coimbatore, tamilnadu",
        },
        {
          _key: k(), _type: "review",
          company:  "AIRPORT RUNMAY MARKING CONTRACTOR",
          text:     '"I am one of the leading airport line markers in South India and highly satisfied with the Global Power paint sprayer. It is affordably priced, highly durable, and performs better compared to other overpriced brands I have used."',
          author:   "JP Enterprises",
          location: "Tirunelveli, Tamilnadu",
        },
      ],
    },
    news: {
      articles: [
        { _key: k(), _type: "newsArticle", date: "26 Mar 2026", title: "New Range of 18V Power Tools Launched", excerpt: "Regular maintenance not only improves performance but also extends the lifespan of your tools." },
        { _key: k(), _type: "newsArticle", date: "26 Mar 2026", title: "New Range of 18V Power Tools Launched", excerpt: "Regular maintenance not only improves performance but also extends the lifespan of your tools." },
        { _key: k(), _type: "newsArticle", date: "26 Mar 2026", title: "New Range of 18V Power Tools Launched", excerpt: "Regular maintenance not only improves performance but also extends the lifespan of your tools." },
        { _key: k(), _type: "newsArticle", date: "26 Mar 2026", title: "New Range of 18V Power Tools Launched", excerpt: "Regular maintenance not only improves performance but also extends the lifespan of your tools." },
      ],
    },
  },

  // ── Products ───────────────────────────────────────────────────────────────
  products: {
    explorer: {
      intro: "Engineered for performance, built for durability — discover tools designed for every level of work, from everyday tasks to industrial applications.",
      categories: [
        {
          _key: k(), _type: "productCategory",
          name:    "POWER TOOLS",
          heading: ["Precision Tools,", "Powerful Results."],
          desc1:   "Our extensive range of power tools is engineered to elevate your projects, from simple DIY tasks to complex professional endeavors.",
          desc2:   "Each tool embodies a fusion of cutting-edge technology and reliable performance, designed to empower your skills and make your work effortless. Whether you're a seasoned professional or a weekend warrior, our power tools are your trusted companions in achieving excellence.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "Blowers & Heat Guns",   desc: "Precision tools for efficient air and heat control in every project." },
            { _key: k(), _type: "productCard", title: "Rotary & Demolition",   desc: "Precision tools for every drilling task, from DIY projects to industrial applications." },
            { _key: k(), _type: "productCard", title: "Grinders & Cutters",    desc: "Precision tools for every cutting task, from DIY projects to industrial applications." },
            { _key: k(), _type: "productCard", title: "Sanders & Polishers",   desc: "Precision tools for every finishing task, from DIY projects to industrial applications." },
            { _key: k(), _type: "productCard", title: "Electric Drills",       desc: "Reliable drills engineered for precision boring in wood, metal, and masonry." },
          ],
        },
        {
          _key: k(), _type: "productCategory",
          name:    "CORDLESS TOOLS",
          heading: ["Unleash Mobility", "and Power."],
          desc1:   "Our cordless tools are engineered to deliver maximum performance without the constraint of a cord, giving you complete freedom on any job site.",
          desc2:   "Powered by advanced lithium-ion batteries, each tool offers extended runtime and consistent power output from the first use to the last.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "Cordless Drills",    desc: "Unleash mobility and power with our versatile, cord-free drilling solutions." },
            { _key: k(), _type: "productCard", title: "Wrench",             desc: "High-torque cordless wrenches built for fastening and loosening in tight spaces." },
            { _key: k(), _type: "productCard", title: "Cutting Tools",      desc: "Cordless cutting tools delivering clean, precise cuts with maximum freedom." },
            { _key: k(), _type: "productCard", title: "Garden Tools",       desc: "Battery-powered garden tools for effortless outdoor maintenance." },
            { _key: k(), _type: "productCard", title: "Agricultural Tools", desc: "Cordless agricultural tools engineered for farm and field applications." },
          ],
        },
        {
          _key: k(), _type: "productCategory",
          name:    "AGRICULTURAL",
          heading: ["Power for", "the Field."],
          desc1:   "Our agricultural tools are built for the demands of farm and field work, combining durability and efficiency for every outdoor application.",
          desc2:   "From brush cutters to water pumps, each product is designed to handle the rigours of agricultural use season after season.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "Brush Cutter & Chain Saw", desc: "Heavy-duty brush cutters and chain saws for efficient land clearing." },
            { _key: k(), _type: "productCard", title: "Water Pump",               desc: "Reliable water pumps for irrigation, drainage, and agricultural water management." },
            { _key: k(), _type: "productCard", title: "Sprayer Pump",             desc: "High-efficiency sprayer pumps for pesticides, fertilizers, and crop protection." },
          ],
        },
        {
          _key: k(), _type: "productCategory",
          name:    "AIRLESS PAINT SPRAYER",
          heading: ["Perfect Finish,", "Every Time."],
          desc1:   "Our airless paint sprayers deliver a professional-quality finish efficiently and evenly across any surface, large or small.",
          desc2:   "Built for both domestic and industrial use, they reduce paint wastage and cut application time significantly compared to traditional methods.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "Sprayer Pump",             desc: "Precision sprayer pumps delivering uniform paint application at high speed." },
            { _key: k(), _type: "productCard", title: "Water Pump",               desc: "High-pressure water transfer pumps for industrial and commercial use." },
            { _key: k(), _type: "productCard", title: "Brush Cutter & Chain Saw", desc: "Professional equipment for clearing and surface preparation before painting." },
          ],
        },
        {
          _key: k(), _type: "productCategory",
          name:    "PRESSURE WASHER",
          heading: ["Clean Power,", "Mighty Force."],
          desc1:   "Our pressure washers combine high-pressure output with intelligent design, making even the toughest cleaning jobs fast and effortless.",
          desc2:   "Available in domestic, semi-commercial, and industrial variants, there is a model suited for every scale of operation.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "Domestic",                 desc: "Compact pressure washers for home and garden cleaning with ease." },
            { _key: k(), _type: "productCard", title: "Semi Commercial",           desc: "Mid-range pressure washers built for regular professional cleaning tasks." },
            { _key: k(), _type: "productCard", title: "Industrial",               desc: "Heavy-duty industrial washers for large-scale and demanding cleaning operations." },
            { _key: k(), _type: "productCard", title: "Brush Cutter & Chain Saw", desc: "Powerful outdoor equipment paired for complete site maintenance." },
          ],
        },
        {
          _key: k(), _type: "productCategory",
          name:    "VACUUM CLEANER",
          heading: ["Clean Space,", "Clear Mind."],
          desc1:   "Our vacuum cleaners are engineered for powerful, consistent suction across every surface type, from fine dust to large debris.",
          desc2:   "Whether for home, auto detailing, or industrial workshops, we offer models built to handle the demands of every environment.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "Domestic",   desc: "Quiet and efficient vacuum cleaners designed for everyday home use." },
            { _key: k(), _type: "productCard", title: "Heavy Duty", desc: "Industrial-grade vacuum cleaners for construction sites and workshops." },
            { _key: k(), _type: "productCard", title: "Foam Machine",desc: "Foam cleaning machines for deep auto detailing and surface treatment." },
          ],
        },
        {
          _key: k(), _type: "productCategory",
          name:    "AIR COMPRESSOR",
          heading: ["Compressed Power,", "Unlimited Possibilities."],
          desc1:   "Our air compressors deliver reliable, consistent compressed air for a wide range of pneumatic tools and industrial systems.",
          desc2:   "From portable direct-drive units to heavy-duty screw compressors, we have the right solution for every need.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "Direct Drive", desc: "Direct drive compressors offering consistent pressure for all pneumatic tools." },
            { _key: k(), _type: "productCard", title: "Oil Free",     desc: "Oil-free compressors for clean air in medical, food, and sensitive applications." },
            { _key: k(), _type: "productCard", title: "Belt Drive",   desc: "Belt drive compressors for smooth, low-noise operation in workshops." },
            { _key: k(), _type: "productCard", title: "Engine Drive", desc: "Engine-powered compressors for remote job sites without power access." },
            { _key: k(), _type: "productCard", title: "Screw Air",    desc: "Rotary screw compressors for continuous, high-volume industrial air supply." },
          ],
        },
        {
          _key: k(), _type: "productCategory",
          name:    "WELDING MACHINE",
          heading: ["Precision Welding,", "Professional Grade."],
          desc1:   "Our welding machines deliver precise arc control and consistent output, trusted by professionals across fabrication, construction, and manufacturing.",
          desc2:   "From MIG and TIG to MMA and plasma cutting, our range covers every welding process with industry-grade reliability.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "MIG",        desc: "MIG welders for fast, clean welds on steel, stainless, and aluminium." },
            { _key: k(), _type: "productCard", title: "TIG",        desc: "TIG welders for precise, high-quality welds on thin and exotic materials." },
            { _key: k(), _type: "productCard", title: "MMA",        desc: "MMA stick welders offering robust performance in all field conditions." },
            { _key: k(), _type: "productCard", title: "Plasma Cut", desc: "Plasma cutters delivering fast, clean cuts through any conductive metal." },
          ],
        },
        {
          _key: k(), _type: "productCategory",
          name:    "HYDRAULIC & MACHINE",
          heading: ["Industrial Power,", "Hydraulic Precision."],
          desc1:   "Our hydraulic and machine tools are built for demanding industrial environments where precision and power are non-negotiable.",
          desc2:   "Engineered to handle the heaviest loads and most complex tasks, they deliver consistent performance across long-term heavy-duty operations.",
          subProducts: [
            { _key: k(), _type: "productCard", title: "Hydraulic Jack",  desc: "Heavy-duty hydraulic jacks for safe vehicle lifting and industrial use." },
            { _key: k(), _type: "productCard", title: "Bench Grinder",   desc: "Precision bench grinders for sharpening, shaping, and deburring metal." },
            { _key: k(), _type: "productCard", title: "Drill Press",     desc: "Accurate drill presses for consistent, repeatable hole boring in any material." },
            { _key: k(), _type: "productCard", title: "Hose Crimping",   desc: "Hydraulic hose crimping machines for reliable high-pressure hose fabrication." },
          ],
        },
      ],
    },
  },

  // ── About ──────────────────────────────────────────────────────────────────
  about: {
    intro: [
      "Global India Power is a trusted name in the power tools industry, known for delivering durable, efficient, and performance-driven solutions. From small workshops to large-scale industrial operations, we cater to a wide spectrum of customers who rely on us for precision tools and dependable service.",
      "Our strength lies in combining global standards with local expertise, ensuring every product meets the demands of real-world applications. With over three decades of industry experience, we have built a reputation for quality, reliability, and exceptional customer service.",
      "We are committed to supporting industries across Kerala and South India with a comprehensive range of power tools, spare parts, and after-sales service — making us the preferred partner for professionals and businesses alike.",
    ],
    productRanges: [
      { _key: k(), _type: "aboutRange", title: "ECNO RANGE",         description: "Cost-effective solutions for everyday use, perfect for small businesses and entry-level users without compromising on reliability." },
      { _key: k(), _type: "aboutRange", title: "PRIME RANGE",        description: "Balanced performance and durability, ideal for regular professional use with enhanced efficiency and output." },
      { _key: k(), _type: "aboutRange", title: "PROFESSIONAL GRADE", description: "Engineered for heavy-duty industrial applications, delivering superior power, precision, and long-lasting performance under demanding conditions." },
    ],
    excellenceIntro: "Innovation is at the heart of everything we do. Our dedicated Production and Research & Development team continuously works to improve product quality, efficiency, and safety.",
    excellenceItems: [
      { _key: k(), _type: "iconBullet", title: "Advanced manufacturing processes" },
      { _key: k(), _type: "iconBullet", title: "Continuous product testing and refinement" },
      { _key: k(), _type: "iconBullet", title: "Focus on durability and performance" },
      { _key: k(), _type: "iconBullet", title: "Adoption of the latest technology" },
    ],
    servicePoints: [
      "Quick Repair & Maintenance",
      "Preventive Maintenance Plans",
      "Tool Diagnostics & Inspection",
      "Wide Inventory Availability",
    ],
    wholesaleTitle: ["Wholesale Supply", "Leaders in South India"],
    wholesaleCopy:  "Global India Power proudly stands as one of the largest wholesale suppliers of power tools in South India. Our extensive distribution network and strong partnerships enable us to serve dealers, retailers, and businesses at scale.",
    certifications: [
      { _key: k(), alt: "Certifications" },
      { _key: k(), alt: "ISO Certification" },
      { _key: k(), alt: "Government e-Marketplace" },
      { _key: k(), alt: "IndiaMART Member" },
    ],
  },

  // ── Make in India ──────────────────────────────────────────────────────────
  makeInIndia: {
    introTitle: "Engineering India's Industrial Future",
    introCopy:  "At Global India Power Tools Company, the spirit of Make in India is deeply integrated into our manufacturing, innovation, and supply chain ecosystem. We are committed to building high-performance industrial products and power solutions that are designed, assembled, and supported in India with uncompromised quality standards.",
    builtTitle: "Proudly Built in India",
    builtCopy:  "Global India Power Tools Company focuses on delivering industrial-grade products manufactured and assembled through a robust local production network. Our facilities are equipped to handle large-scale production requirements while maintaining precision, durability, and performance.",
    strengthCards: [
      { _key: k(), label: "Own Fabrication and Assembly Facilities",    red: true  },
      { _key: k(), label: "High-Quality Powder Coating Systems",        red: false },
      { _key: k(), label: "Customized Manufacturing for Industrial Applications", red: true  },
      { _key: k(), label: "Quality-Focused Production Workflow",        red: false },
      { _key: k(), label: "Large-Scale Industrial Product Capabilities",red: true  },
      { _key: k(), label: "Reliable Testing and Inspection Procedures", red: false },
    ],
    innovationCards: [
      { _key: k(), caption: "Dedicated R&D and innovation team" },
      { _key: k(), caption: "Experienced technicians and engineers" },
      { _key: k(), caption: "Product quality assurance and testing" },
      { _key: k(), caption: "Focus on long-term operational reliability" },
    ],
  },

  // ── Contact ────────────────────────────────────────────────────────────────
  contact: {
    contacts: [
      { _key: k(), _type: "contactMethod", kind: "phone",    label: "Connect with us",   value: "+91 79428 02558",                                               href: "tel:+917942802558" },
      { _key: k(), _type: "contactMethod", kind: "whatsapp", label: "Chat via WhatsApp", value: "+91 9876543210",                                                href: "https://wa.me/919876543210" },
      { _key: k(), _type: "contactMethod", kind: "email",    label: "Mail us on",        value: "hello@globalpowertools.in",                                     href: "mailto:hello@globalpowertools.in" },
      { _key: k(), _type: "contactMethod", kind: "map",      label: "Visit us at",       value: "Near, Saint Mathews Church Road VennalaPalarivattom, Ernakulam, Kerala 682028", href: "https://maps.google.com" },
    ],
  },

  // ── Dealers ────────────────────────────────────────────────────────────────
  dealers: {
    partnerCards: [
      { _key: k(), _type: "partnerCard", title: "STRONG MARKET PRESENCE", desc: "Trusted across South India with a growing dealer network",  red: true,  icon: "globe"    },
      { _key: k(), _type: "partnerCard", title: "WIDE PRODUCT RANGE",     desc: "Econo, Prime & Professional-grade tools",                   red: false, icon: "tools"    },
      { _key: k(), _type: "partnerCard", title: "ATTRACTIVE MARGINS",     desc: "Competitive wholesale pricing for better profits",           red: true,  icon: "pricing"  },
      { _key: k(), _type: "partnerCard", title: "SERVICE & SPARE SUPPORT",desc: "Dedicated after-sales and parts availability",               red: false, icon: "support"  },
    ],
    steps: [
      { _key: k(), _type: "dealerStep", n: "1.", title: "Submit Application",      desc: "Fill out the dealer enquiry form" },
      { _key: k(), _type: "dealerStep", n: "2.", title: "Verification & Review",   desc: "Our team evaluates your profile" },
      { _key: k(), _type: "dealerStep", n: "3.", title: "Approval & Onboarding",   desc: "Get onboarded with pricing & support" },
      { _key: k(), _type: "dealerStep", n: "4.", title: "Start Selling",           desc: "Begin your journey with Global India Power" },
    ],
  },

  // ── Footer ─────────────────────────────────────────────────────────────────
  footer: {
    description: "Global Power Tools in Kerala a leading Importer and Supplier of Power Tools .Global Power Tools in Kerala a leading Importer and Supplier of Power Tools",
    promises: [
      { _key: k(), _type: "footerPromise", title: "Great Value",                   copy: "Most popular brands and widest range at lowest prices.",              icon: "value"   },
      { _key: k(), _type: "footerPromise", title: "Quick & Professional Repair",   copy: "India's most popular and secure payment gateway.",                   icon: "repair"  },
      { _key: k(), _type: "footerPromise", title: "Genuine Products",              copy: "Certified original products sourced directly from Brands",           icon: "genuine" },
    ],
    quickLinks: [
      { _key: k(), _type: "footerLink", label: "About Us",  href: "/about"    },
      { _key: k(), _type: "footerLink", label: "Products",  href: "/products" },
      { _key: k(), _type: "footerLink", label: "Services",  href: "/contact"  },
      { _key: k(), _type: "footerLink", label: "News",      href: "/news"     },
      { _key: k(), _type: "footerLink", label: "Career",    href: "#"         },
      { _key: k(), _type: "footerLink", label: "FAQ",       href: "#"         },
    ],
    usefulLinks: [
      { _key: k(), _type: "footerLink", label: "Visit Card", href: "/visit-store" },
      { _key: k(), _type: "footerLink", label: "Track Your Order",        href: "#" },
      { _key: k(), _type: "footerLink", label: "Warranty Registration",   href: "#" },
      { _key: k(), _type: "footerLink", label: "Offers and Discounts",    href: "#" },
    ],
    policyLinks: [
      { _key: k(), _type: "footerLink", label: "Warranty Instructions",      href: "#" },
      { _key: k(), _type: "footerLink", label: "Return and Refund Policy",   href: "#" },
      { _key: k(), _type: "footerLink", label: "Shipping Policy",            href: "#" },
      { _key: k(), _type: "footerLink", label: "Privacy Policy",             href: "#" },
      { _key: k(), _type: "footerLink", label: "Terms and Conditions",       href: "#" },
      { _key: k(), _type: "footerLink", label: "Terms of Service",           href: "#" },
    ],
    openingHoursLabel: "Opening Hours",
    openingHours:      "Monday To Saturday -  9.00 Am To 7.00 Pm",
    copyright:         "© 2026 Global Power . All Rights Reserved",
    credits:           "Designed & Developed By mits",
  },
};

// ── Upload ─────────────────────────────────────────────────────────────────
async function withRetry(fn, attempts = 3, delayMs = 1500) {
  for (let i = 1; i <= attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      const retryable = ["ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "ENOTFOUND"].includes(err.code);
      if (!retryable || i === attempts) throw err;
      console.warn(`  ⚠ Network error (${err.code}), retrying (${i}/${attempts - 1})…`);
      await new Promise(r => setTimeout(r, delayMs * i));
    }
  }
}

async function main() {
  console.log(`\nSeeding Sanity CMS (project: ${projectId}, dataset: ${dataset})...\n`);

  // Delete any open draft so the Studio shows the seeded published content
  await withRetry(() =>
    client.delete(`drafts.${doc._id}`).catch(() => {/* no draft – fine */})
  );

  const result = await withRetry(() => client.createOrReplace(doc));

  console.log(`✓ Document created/replaced: ${result._id}`);
  console.log(`\nDone! Open the Studio at /studio to review and upload images.`);
  console.log(`\nNOTE: All Sanity "image" type fields were skipped.`);
  console.log(`      Upload them via Studio → Site Content → (each section).`);
}

main().catch((err) => {
  console.error("\n❌ Seed failed:", err.message ?? err);
  if (err.code) console.error(`   Error code: ${err.code}`);
  if (err.statusCode) console.error(`   HTTP status: ${err.statusCode}`);
  process.exit(1);
});
