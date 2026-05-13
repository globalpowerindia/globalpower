import { defineField, defineType } from "sanity";

export const reviewSchema = defineType({
  name: "review",
  title: "Review",
  type: "object",
  fields: [
    defineField({ name: "company", title: "Company", type: "string" }),
    defineField({ name: "text", title: "Review Text", type: "text", rows: 4 }),
    defineField({ name: "author", title: "Author", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "avatar", title: "Avatar", type: "image" }),
  ],
  preview: {
    select: { title: "author", subtitle: "company" },
  },
});
