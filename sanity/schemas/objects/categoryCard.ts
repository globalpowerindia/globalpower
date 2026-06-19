import { defineField, defineType } from "sanity";

export const categoryCardSchema = defineType({
  name: "categoryCard",
  title: "Category Card",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
    defineField({
      name: "image",
      title: "Image",
      description: "600×600 px | 1:1 square. Used as fallback when no video is set.",
      type: "image",
    }),
    defineField({
      name: "images",
      title: "Slideshow Images",
      description: "Auto-slide inside the card. Used when no video is set. Each image: 600×600 px | 1:1 square.",
      type: "array",
      of: [{ type: "image" }],
    }),
    defineField({
      name: "video",
      title: "Video (replaces image)",
      description: "MP4 (H.264), 600×600 px | 1:1 square. Max 1 MB. Compress at cloudconvert.com before uploading. Loops silently in the card.",
      type: "file",
      options: { accept: "video/*" },
    }),
  ],
});
