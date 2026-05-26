import { defineField, defineType } from "sanity";

export const productCardSchema = defineType({
  name: "productCard",
  title: "Product Card",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
    defineField({
      name: "img",
      title: "Image",
      description: "600×600 px | 1:1 square.",
      type: "image",
    }),
  ],
});
