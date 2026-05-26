import { defineField, defineType } from "sanity";

export const aboutRangeSchema = defineType({
  name: "aboutRange",
  title: "Product Range",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
    defineField({
      name: "image",
      title: "Image",
      description: "800×530 px | 3:2 ratio.",
      type: "image",
    }),
  ],
  preview: {
    select: { title: "title" },
  },
});
