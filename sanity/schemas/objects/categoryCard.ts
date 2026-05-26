import { defineField, defineType } from "sanity";

export const categoryCardSchema = defineType({
  name: "categoryCard",
  title: "Category Card",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
    defineField({
      name: "image",
      title: "Image",
      description: "600×600 px | 1:1 square.",
      type: "image",
    }),
    defineField({
      name: "images",
      title: "Slideshow Images",
      description: "Auto-slide inside the card. Replaces the single Image above when set. Each image: 600×600 px | 1:1 square.",
      type: "array",
      of: [{ type: "image" }],
    }),
  ],
});
