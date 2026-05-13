import { defineField, defineType } from "sanity";

export const highlightItemSchema = defineType({
  name: "highlightItem",
  title: "Highlight Item",
  type: "object",
  fields: [
    defineField({ name: "media", title: "Media (image or video)", type: "mediaItem" }),
    defineField({ name: "alt", title: "Alt Text", type: "string" }),
  ],
  preview: {
    select: { title: "alt" },
  },
});
