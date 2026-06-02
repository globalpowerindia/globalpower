import { defineField, defineType } from "sanity";
import { SlugStringInput } from "../../components/SlugStringInput";

export const newsArticleSchema = defineType({
  name: "newsArticle",
  title: "News Article",
  type: "object",
  fields: [
    defineField({ name: "date", title: "Date", type: "string", description: "e.g. 26 Mar 2026" }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "string",
      description: "URL-friendly identifier, e.g. new-range-18v-tools. Leave blank to auto-generate from title.",
      components: { input: SlugStringInput },
    }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 2 }),
    defineField({
      name: "image",
      title: "Image",
      description: "800×530 px | 3:2 ratio.",
      type: "image",
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g. Product Launch, Tips, Maintenance",
    }),
    defineField({
      name: "content",
      title: "Article Body",
      type: "array",
      of: [{ type: "text" }],
      description: "Each item is one paragraph. Add as many paragraphs as needed.",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "date" },
  },
});
