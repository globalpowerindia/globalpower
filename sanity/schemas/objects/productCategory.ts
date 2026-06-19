import { defineField, defineType } from "sanity";

export const productCategorySchema = defineType({
  name: "productCategory",
  title: "Product Category",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Category Name", type: "string" }),
    defineField({
      name: "heroImage",
      title: "Hero Image",
      description: "Shown when no Hero Video is set.",
      type: "image",
    }),
    defineField({
      name: "heroVideo",
      title: "Hero Video (replaces image)",
      description: "MP4 (H.264). Max 2 MB. Compress at cloudconvert.com before uploading. Loops silently.",
      type: "file",
      options: { accept: "video/*" },
    }),
    defineField({ name: "heading", title: "Heading Lines", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "desc1", title: "Description 1", type: "text", rows: 3 }),
    defineField({ name: "desc2", title: "Description 2", type: "text", rows: 3 }),
    defineField({ name: "subProducts", title: "Sub-Products", type: "array", of: [{ type: "productCard" }] }),
  ],
  preview: {
    select: { title: "name" },
  },
});
