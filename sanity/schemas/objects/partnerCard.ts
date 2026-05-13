import { defineField, defineType } from "sanity";

export const partnerCardSchema = defineType({
  name: "partnerCard",
  title: "Partner Card",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
    defineField({ name: "red", title: "Red Background", type: "boolean" }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      options: { list: ["globe", "tools", "pricing", "support"] },
    }),
  ],
  preview: {
    select: { title: "title" },
  },
});
