import { defineField, defineType } from "sanity";

export const newsArticleSchema = defineType({
  name: "newsArticle",
  title: "News Article",
  type: "object",
  fields: [
    defineField({ name: "date", title: "Date", type: "string", description: "e.g. 26 Mar 2026" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 2 }),
    defineField({
      name: "image",
      title: "Image",
      description: "800×530 px | 3:2 ratio.",
      type: "image",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "date" },
  },
});
