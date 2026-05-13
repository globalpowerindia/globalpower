import { defineField, defineType } from "sanity";

export const aboutRangeSchema = defineType({
  name: "aboutRange",
  title: "Product Range",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
    defineField({ name: "image", title: "Image", type: "image" }),
  ],
  preview: {
    select: { title: "title" },
  },
});
