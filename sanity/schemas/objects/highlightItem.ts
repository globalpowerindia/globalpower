import { defineField, defineType } from "sanity";

export const highlightItemSchema = defineType({
  name: "highlightItem",
  title: "Highlight Item",
  type: "object",
  fields: [
    defineField({ name: "media", title: "Media (image or video)", type: "mediaItem" }),
    defineField({ name: "alt", title: "Alt Text", type: "string" }),
    defineField({
      name: "link",
      title: "Link URL (YouTube / Instagram)",
      description: "Optional. When set, clicking this card opens the link in a new tab. Paste a YouTube or Instagram URL.",
      type: "url",
    }),
  ],
  preview: {
    select: { title: "alt" },
  },
});
