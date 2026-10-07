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
    { name: "visitStore", title: "Visit Store" },
    { name: "footer",      title: "Footer" },
  ],

  fields: [
    defineField({ name: "visitStore", title: "Visit Store", type: "visitStore", group: "visitStore" }),
    // ── Global ────────────────────────────────────────────────────────────────
    defineField({
      name: "launchVideo",
      title: "Launch / Intro Video",
      description: "Plays once per session on first visit. MP4 (H.264), 1920×1080 px, 16:9 ratio, max 50 MB.",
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
        defineField({
          name: "aboutImage",
          title: "About Section Image",
          description: "800×600 px | 4:3 ratio.",
          type: "image",
          options: { hotspot: true },
        }),
        defineField({
          name: "clientLogos",
          title: "Client Logos",
          description: "Transparent PNG, 200×80 px | 5:2 ratio. Upload logos without background.",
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
          title: "Product Showcase",
          description: "Each panel supports image or video media. See individual panel descriptions for sizes.",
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
            defineField({
              name: "heroPhoto",
              title: "Hero Photo",
              description: "500×600 px | 5:6 ratio (portrait).",
              type: "image",
            }),
            defineField({
              name: "googleImage",
              title: "Google Logo",
              description: "Transparent PNG, 200×70 px | landscape.",
              type: "image",
            }),
            defineField({
              name: "metaImage",
              title: "Meta Logo",
              description: "Transparent PNG, 200×70 px | landscape.",
              type: "image",
            }),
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
            defineField({
              name: "heroImage",
              title: "Hero Banner Image",
              type: "image",
              description: "1440×540 px | 8:3 ratio. Full-width banner for the News & Updates page.",
            }),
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
        defineField({
          name: "heroImage",
          title: "Hero Image",
          description: "1440×540 px | 8:3 ratio. Full-width page banner.",
          type: "image",
        }),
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
        defineField({
          name: "heroImage",
          title: "Hero Image (single)",
          description: "1440×540 px | 8:3 ratio. Full-width page banner.",
          type: "image",
        }),
        defineField({
          name: "heroImages",
          title: "Hero Images (Slideshow)",
          description: "Auto-sliding hero. Replaces the single Hero Image above when set. Each image: 1440×540 px | 8:3 ratio.",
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
        defineField({
          name: "serviceImage",
          title: "Service Image",
          description: "900×600 px | 3:2 ratio.",
          type: "image",
        }),
        defineField({
          name: "serviceCheckIcon",
          title: "Service Check Icon",
          description: "Transparent PNG, 60×60 px | 1:1 square.",
          type: "image",
        }),
        defineField({
          name: "wholesaleImage",
          title: "Wholesale Image",
          description: "900×600 px | 3:2 ratio.",
          type: "image",
        }),
        defineField({
          name: "wholesaleCtaIcon",
          title: "Wholesale CTA Icon",
          description: "Transparent PNG, 60×60 px | 1:1 square.",
          type: "image",
        }),
        defineField({
          name: "wholesaleTitle",
          title: "Wholesale Title Lines",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({ name: "wholesaleCopy", title: "Wholesale Copy", type: "text", rows: 3 }),
        defineField({
          name: "galleryImages",
          title: "Gallery (Images & Videos)",
          description: "Slideshow shown after the Wholesale section. Supports both images and videos. Images: 1200×800 px | 3:2 ratio. Videos: MP4 (H.264), 1920×1080 px, max 50 MB.",
          type: "array",
          of: [{ type: "mediaItem" }],
        }),
        defineField({
          name: "certifications",
          title: "Certifications",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                defineField({
                  name: "src",
                  title: "Logo Image",
                  description: "Transparent PNG, 200×100 px | 2:1 ratio.",
                  type: "image",
                }),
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
        defineField({
          name: "heroImage",
          title: "Hero Image",
          description: "1920×1080 px | 16:9 ratio. Full-width hero background.",
          type: "image",
        }),
        defineField({
          name: "heroVideo",
          title: "Hero Video",
          description: "Replaces the hero image when set. MP4 (H.264), 1920×1080 px, 16:9 ratio, max 50 MB.",
          type: "file",
          options: { accept: "video/*" },
        }),
        defineField({
          name: "heroVideoPoster",
          title: "Hero Video Poster",
          description: "Thumbnail shown before the video loads. 1920×1080 px | 16:9 ratio.",
          type: "image",
        }),
        defineField({
          name: "lionImage",
          title: "Lion / Make-in-India Emblem",
          description: "Transparent PNG, 300×300 px | 1:1 square.",
          type: "image",
        }),
        defineField({
          name: "verifiedIcon",
          title: "Verified Icon",
          description: "Transparent PNG, 80×80 px | 1:1 square.",
          type: "image",
        }),
        defineField({
          name: "factoryImage",
          title: "Factory Image",
          description: "1200×800 px | 3:2 ratio.",
          type: "image",
        }),
        defineField({
          name: "factoryVideo",
          title: "Factory Video",
          description: "Replaces the factory image when set. MP4 (H.264), 1920×1080 px, 16:9 ratio, max 50 MB.",
          type: "file",
          options: { accept: "video/*" },
        }),
        defineField({
          name: "factoryVideoPoster",
          title: "Factory Video Poster",
          description: "Thumbnail shown before the video loads. 1920×1080 px | 16:9 ratio.",
          type: "image",
        }),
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
          description: "Transparent PNG, 200×80 px | 5:2 ratio. Will scroll across the page.",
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
                defineField({
                  name: "src",
                  title: "Image",
                  description: "600×400 px | 3:2 ratio.",
                  type: "image",
                }),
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
        defineField({
          name: "heroImage",
          title: "Hero Image",
          description: "1440×540 px | 8:3 ratio. Full-width page banner.",
          type: "image",
        }),
        defineField({
          name: "supportFormImage",
          title: "Support Form Image",
          description: "600×800 px | 3:4 ratio (portrait).",
          type: "image",
          options: { hotspot: true },
        }),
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
        defineField({
          name: "heroImage",
          title: "Hero Image",
          description: "1440×540 px | 8:3 ratio. Full-width page banner.",
          type: "image",
        }),
        defineField({
          name: "enquireFormImage",
          title: "Enquire Form Image",
          description: "600×800 px | 3:4 ratio (portrait).",
          type: "image",
          options: { hotspot: true },
        }),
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
        defineField({
          name: "logo",
          title: "Logo",
          description: "Transparent PNG, 200×200 px | 1:1 square.",
          type: "image",
        }),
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
        defineField({
          name: "gemLogo",
          title: "GeM Logo",
          description: "Transparent PNG, 200×70 px | landscape.",
          type: "image",
        }),
        defineField({
          name: "indiamartLogo",
          title: "IndiaMART Logo",
          description: "Transparent PNG, 200×70 px | landscape.",
          type: "image",
        }),
        defineField({ name: "copyright", title: "Copyright", type: "string" }),
      ],
    }),
  ],
});
