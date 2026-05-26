import { defineField, defineType } from "sanity";

export const showcasePanelSchema = defineType({
  name: "showcasePanel",
  title: "Showcase Panel",
  type: "object",
  fields: [
    defineField({
      name: "media",
      title: "Media (image or video)",
      description: "Panel 1 (two-col left): 900×540 px | 5:3 ratio. Panel 2 & 3 (full-width): 1440×540 px | 8:3 ratio. Video: MP4 (H.264), max 50 MB.",
      type: "mediaItem",
    }),
    defineField({
      name: "badge",
      title: "Badge Image",
      description: "Optional badge (e.g. warranty sticker). Transparent PNG, 200×200 px | 1:1 square.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "heading", title: "Heading Lines", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "productName", title: "Product Name", type: "string" }),
    defineField({ name: "link", title: "Link URL", description: "Optional. When set, the entire panel becomes a clickable link.", type: "url" }),
  ],
  preview: {
    select: { title: "productName" },
  },
});
