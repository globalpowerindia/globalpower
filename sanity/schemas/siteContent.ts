import { defineField, defineType } from "sanity";

export const siteContentSchema = defineType({
  name: "siteContent",
  title: "Site Content",
  type: "document",

  preview: {
    select: {},
    prepare: () => ({ title: "Site Content" }),
  },

  groups: [
    { name: "global",      title: "Global Settings", default: true },
    { name: "home",        title: "Home" },
    { name: "products",    title: "Products" },
    { name: "about",       title: "About Us" },
    { name: "makeInIndia", title: "Make in India" },
    { name: "contact",     title: "Contact" },
    { name: "dealers",     title: "Dealers" },
    { name: "footer",      title: "Footer" },
  ],

  fields: [
    // ── Global ────────────────────────────────────────────────────────────────
    defineField({
      name: "launchVideo",
      title: "Launch / Intro Video",
      description: "Plays once per session when a visitor first opens the website.",
      type: "file",
      options: { accept: "video/*" },
      group: "global",
    }),

    // ── Home ──────────────────────────────────────────────────────────────────
    defineField({
      name: "home",
      title: "Home",
      type: "object",
      group: "home",
      fields: [
        defineField({ name: "hero", title: "Hero", type: "hero" }),
        defineField({
          name: "stats",
          title: "Stats",
          type: "object",
          fields: [
            defineField({
              name: "metrics",
              title: "Metric Lines",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        }),
        defineField({ name: "aboutImage", title: "About Section Image", type: "image", options: { hotspot: true } }),
        defineField({
          name: "clientLogos",
          title: "Client Logos",
          type: "array",
          of: [{ type: "image" }],
        }),
        defineField({
          name: "topCategories",
          title: "Top Categories",
          type: "array",
          of: [{ type: "categoryCard" }],
        }),
        defineField({
          name: "productShowcase",
          title: "Product Showcase (3 panels)",
          description: "Exactly 3 panels. Each panel supports image or video media.",
          type: "array",
          of: [{ type: "showcasePanel" }],
        }),
        defineField({
          name: "productHighlights",
          title: "Product Highlights",
          description: "Scrollable highlight cards. Each card supports image or video media.",
          type: "array",
          of: [{ type: "highlightItem" }],
        }),
        defineField({
          name: "testimonials",
          title: "Testimonials",
          type: "object",
          fields: [
            defineField({ name: "heroPhoto", title: "Hero Photo", type: "image" }),
            defineField({ name: "googleImage", title: "Google Logo", type: "image" }),
            defineField({ name: "metaImage", title: "Meta Logo", type: "image" }),
            defineField({ name: "heroMetric", title: "Hero Metric (e.g. 1 Million +)", type: "string" }),
            defineField({ name: "heroMetricLabel", title: "Hero Metric Label", type: "string" }),
            defineField({ name: "googleRating", title: "Google Rating", type: "string" }),
            defineField({ name: "metaRating", title: "Meta Rating", type: "string" }),
            defineField({ name: "reviews", title: "Reviews", type: "array", of: [{ type: "review" }] }),
          ],
        }),
        defineField({
          name: "news",
          title: "News",
          type: "object",
          fields: [
            defineField({ name: "articles", title: "Articles", type: "array", of: [{ type: "newsArticle" }] }),
          ],
        }),
      ],
    }),

    // ── Products ──────────────────────────────────────────────────────────────
    defineField({
      name: "products",
      title: "Products",
      type: "object",
      group: "products",
      fields: [
        defineField({ name: "heroImage", title: "Hero Image", type: "image" }),
        defineField({
          name: "explorer",
          title: "Product Explorer",
          type: "object",
          fields: [
            defineField({ name: "intro", title: "Intro Text", type: "text", rows: 3 }),
            defineField({
              name: "categories",
              title: "Categories",
              type: "array",
              of: [{ type: "productCategory" }],
            }),
          ],
        }),
      ],
    }),

    // ── About ─────────────────────────────────────────────────────────────────
    defineField({
      name: "about",
      title: "About",
      type: "object",
      group: "about",
      fields: [
        defineField({ name: "heroImage", title: "Hero Image (single)", type: "image" }),
        defineField({
          name: "heroImages",
          title: "Hero Images (Slideshow)",
          description: "Upload multiple images for an auto-sliding hero. When set, replaces the single Hero Image above.",
          type: "array",
          of: [{ type: "image" }],
        }),
        defineField({
          name: "intro",
          title: "Intro Paragraphs",
          type: "array",
          of: [{ type: "text" }],
        }),
        defineField({
          name: "productRanges",
          title: "Product Ranges",
          type: "array",
          of: [{ type: "aboutRange" }],
        }),
        defineField({ name: "excellenceIntro", title: "Excellence Intro", type: "text", rows: 2 }),
        defineField({
          name: "excellenceItems",
          title: "Excellence Items",
          type: "array",
          of: [{ type: "iconBullet" }],
        }),
        defineField({
          name: "servicePoints",
          title: "Service Points",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({ name: "serviceImage", title: "Service Image", type: "image" }),
        defineField({ name: "serviceCheckIcon", title: "Service Check Icon", type: "image" }),
        defineField({ name: "wholesaleImage", title: "Wholesale Image", type: "image" }),
        defineField({ name: "wholesaleCtaIcon", title: "Wholesale CTA Icon", type: "image" }),
        defineField({
          name: "wholesaleTitle",
          title: "Wholesale Title Lines",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({ name: "wholesaleCopy", title: "Wholesale Copy", type: "text", rows: 3 }),
        defineField({
          name: "certifications",
          title: "Certifications",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "src", title: "Logo Image", type: "image" }),
                defineField({ name: "alt", title: "Alt Text", type: "string" }),
              ],
              preview: { select: { title: "alt" } },
            },
          ],
        }),
      ],
    }),

    // ── Make in India ─────────────────────────────────────────────────────────
    defineField({
      name: "makeInIndia",
      title: "Make in India",
      type: "object",
      group: "makeInIndia",
      fields: [
        defineField({ name: "heroImage", title: "Hero Image", type: "image" }),
        defineField({
          name: "heroVideo",
          title: "Hero Video",
          description: "If set, replaces the hero image with an autoplaying video.",
          type: "file",
          options: { accept: "video/*" },
        }),
        defineField({ name: "heroVideoPoster", title: "Hero Video Poster", description: "Thumbnail shown before the video loads.", type: "image" }),
        defineField({ name: "lionImage", title: "Lion / Make-in-India Emblem", type: "image" }),
        defineField({ name: "verifiedIcon", title: "Verified Icon", type: "image" }),
        defineField({ name: "factoryImage", title: "Factory Image", type: "image" }),
        defineField({
          name: "factoryVideo",
          title: "Factory Video",
          description: "If set, replaces the factory image with an autoplaying video.",
          type: "file",
          options: { accept: "video/*" },
        }),
        defineField({ name: "factoryVideoPoster", title: "Factory Video Poster", description: "Thumbnail shown before the video loads.", type: "image" }),
        defineField({ name: "introTitle", title: "Intro Title", type: "string" }),
        defineField({ name: "introCopy", title: "Intro Copy", type: "text", rows: 3 }),
        defineField({ name: "builtTitle", title: "Built Title", type: "string" }),
        defineField({ name: "builtCopy", title: "Built Copy", type: "text", rows: 3 }),
        defineField({
          name: "strengthCards",
          title: "Strength Cards",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "label", title: "Label", type: "string" }),
                defineField({ name: "red", title: "Red Background", type: "boolean" }),
              ],
              preview: { select: { title: "label" } },
            },
          ],
        }),
        defineField({
          name: "brandLogos",
          title: "Brand Logos (marquee)",
          type: "array",
          of: [{ type: "image" }],
        }),
        defineField({
          name: "innovationCards",
          title: "Innovation Cards",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "src", title: "Image", type: "image" }),
                defineField({ name: "caption", title: "Caption", type: "string" }),
              ],
              preview: { select: { title: "caption" } },
            },
          ],
        }),
      ],
    }),

    // ── Contact ───────────────────────────────────────────────────────────────
    defineField({
      name: "contact",
      title: "Contact",
      type: "object",
      group: "contact",
      fields: [
        defineField({ name: "heroImage", title: "Hero Image", type: "image" }),
        defineField({ name: "supportFormImage", title: "Support Form Image", type: "image", options: { hotspot: true } }),
        defineField({
          name: "contacts",
          title: "Contact Methods",
          type: "array",
          of: [{ type: "contactMethod" }],
        }),
        defineField({
          name: "faqs",
          title: "FAQs",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                defineField({ name: "question", title: "Question", type: "string" }),
                defineField({ name: "answer", title: "Answer", type: "text", rows: 3 }),
                defineField({ name: "defaultOpen", title: "Open by default", type: "boolean", initialValue: false }),
              ],
              preview: { select: { title: "question" } },
            },
          ],
        }),
      ],
    }),

    // ── Dealers ───────────────────────────────────────────────────────────────
    defineField({
      name: "dealers",
      title: "Dealers Connect",
      type: "object",
      group: "dealers",
      fields: [
        defineField({ name: "heroImage", title: "Hero Image", type: "image" }),
        defineField({ name: "enquireFormImage", title: "Enquire Form Image", type: "image", options: { hotspot: true } }),
        defineField({
          name: "partnerCards",
          title: "Partner Cards",
          type: "array",
          of: [{ type: "partnerCard" }],
        }),
        defineField({
          name: "steps",
          title: "How It Works Steps",
          type: "array",
          of: [{ type: "dealerStep" }],
        }),
      ],
    }),

    // ── Footer ────────────────────────────────────────────────────────────────
    defineField({
      name: "footer",
      title: "Footer",
      type: "object",
      group: "footer",
      fields: [
        defineField({ name: "logo", title: "Logo", type: "image" }),
        defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
        defineField({
          name: "promises",
          title: "Promises",
          type: "array",
          of: [{ type: "footerPromise" }],
        }),
        defineField({ name: "quickLinks", title: "Quick Links", type: "array", of: [{ type: "footerLink" }] }),
        defineField({ name: "usefulLinks", title: "Useful Links", type: "array", of: [{ type: "footerLink" }] }),
        defineField({ name: "policyLinks", title: "Policy Links", type: "array", of: [{ type: "footerLink" }] }),
        defineField({ name: "openingHoursLabel", title: "Opening Hours Label", type: "string" }),
        defineField({
          name: "openingHours",
          title: "Opening Hours",
          description: "Each line is shown separately (e.g. \"Mon–Fri: 9am–7pm\", \"Sat: 9am–5pm\").",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({ name: "gemLogo", title: "GeM Logo", type: "image" }),
        defineField({ name: "indiamartLogo", title: "IndiaMART Logo", type: "image" }),
        defineField({ name: "copyright", title: "Copyright", type: "string" }),
        defineField({ name: "credits", title: "Credits", type: "string" }),
      ],
    }),
  ],
});
