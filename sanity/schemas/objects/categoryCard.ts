import { defineField, defineType } from "sanity";

export const categoryCardSchema = defineType({
  name: "categoryCard",
  title: "Category Card",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
    defineField({ name: "image", title: "Image", type: "image" }),
    defineField({
      name: "images",
      title: "Slideshow Images",
      description: "Upload multiple images to auto-slide inside this card. When set, these replace the single Image above.",
      type: "array",
      of: [{ type: "image" }],
    }),
  ],
});
