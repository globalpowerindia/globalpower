import { defineField, defineType } from "sanity";

export const showcasePanelSchema = defineType({
  name: "showcasePanel",
  title: "Showcase Panel",
  type: "object",
  fields: [
    defineField({ name: "media", title: "Media (image or video)", type: "mediaItem" }),
    defineField({
      name: "badge",
      title: "Badge Image",
      type: "image",
      options: { hotspot: true },
      description: "Optional badge shown on the panel (e.g. warranty badge, 'New' sticker).",
    }),
    defineField({ name: "heading", title: "Heading Lines", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
    defineField({ name: "productName", title: "Product Name", type: "string" }),
  ],
  preview: {
    select: { title: "productName" },
  },
});
