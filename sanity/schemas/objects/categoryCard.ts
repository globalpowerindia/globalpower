import { defineField, defineType } from "sanity";

export const categoryCardSchema = defineType({
  name: "categoryCard",
  title: "Category Card",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
    defineField({ name: "image", title: "Image", type: "image" }),
  ],
});
