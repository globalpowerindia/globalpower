import { defineField, defineType } from "sanity";

export const newsArticleSchema = defineType({
  name: "newsArticle",
  title: "News Article",
  type: "object",
  fields: [
    defineField({ name: "date", title: "Date", type: "string", description: "e.g. 26 Mar 2026" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 2 }),
    defineField({ name: "image", title: "Image", type: "image" }),
  ],
  preview: {
    select: { title: "title", subtitle: "date" },
  },
});
