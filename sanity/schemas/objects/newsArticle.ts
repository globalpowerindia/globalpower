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
    defineField({ name: "source", title: "Source / Author", type: "string", description: "e.g. Global Power" }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 2 }),
    defineField({
      name: "image",
      title: "Card Thumbnail",
      description: "Used on listing cards — 800×530 px | 3:2 ratio.",
      type: "image",
    }),
    defineField({
      name: "bodyImage",
      title: "Body Image",
      description: "Full-width image displayed inside the article body — 1235×490 px recommended.",
      type: "image",
    }),
    defineField({
      name: "sideImages",
      title: "Side-by-Side Images",
      description: "Two images displayed side by side in the article — each ~600×490 px. Maximum 2 images.",
      type: "array",
      of: [{ type: "image" }],
      validation: (Rule) => Rule.max(2),
    }),
    defineField({
      name: "sideImagesAfterSection",
      title: "Insert Side Images After Section #",
      description: "Zero-based index. 0 = after 1st section, 1 = after 2nd section, etc. Leave blank to show side images after all sections.",
      type: "number",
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
      title: "Intro Paragraphs",
      type: "array",
      of: [{ type: "string" }],
      description: "Opening paragraphs displayed before the body image. Add as many as needed.",
    }),
    defineField({
      name: "sections",
      title: "Article Sections",
      description: "Structured body sections with optional heading, paragraphs, bullet points, and checkmarks.",
      type: "array",
      of: [
        {
          type: "object",
          name: "articleSection",
          title: "Section",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string" }),
            defineField({
              name: "paragraphs",
              title: "Paragraphs",
              type: "array",
              of: [{ type: "string" }],
            }),
            defineField({
              name: "bullets",
              title: "Bullet Points",
              type: "array",
              of: [{ type: "string" }],
              description: "Shown as a bulleted list",
            }),
            defineField({
              name: "checkmarks",
              title: "Checkmark Items",
              type: "array",
              of: [{ type: "string" }],
              description: "Shown with ✓ prefix",
            }),
            defineField({
              name: "closingParagraphs",
              title: "Closing Paragraphs",
              type: "array",
              of: [{ type: "string" }],
              description: "Paragraphs shown after the bullet/checkmark list",
            }),
          ],
          preview: { select: { title: "heading" } },
        },
      ],
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "date" },
  },
});
