import { defineField, defineType } from "sanity";

export const productCardSchema = defineType({
  name: "productCard",
  title: "Product Card",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
    defineField({ name: "img", title: "Image", type: "image" }),
  ],
});
