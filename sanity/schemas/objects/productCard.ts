import { defineField, defineType } from "sanity";

export const productCardSchema = defineType({
  name: "productCard",
  title: "Product Card",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
    defineField({
      name: "img",
      title: "Image",
      description: "600×600 px | 1:1 square. Used when no video is set.",
      type: "image",
    }),
    defineField({
      name: "video",
      title: "Video (replaces image)",
      description: "MP4 (H.264), 600×600 px | 1:1 square. Max 1 MB. Compress at cloudconvert.com before uploading. Loops silently.",
      type: "file",
      options: { accept: "video/*" },
    }),
  ],
});
