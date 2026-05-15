import { defineField, defineType } from "sanity";

export const heroSchema = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({ name: "image", title: "Background Image", type: "image" }),
    defineField({
      name: "video",
      title: "Background Video",
      description: "Optional. If set, plays as the hero background instead of the image.",
      type: "file",
      options: { accept: "video/*" },
    }),
    defineField({
      name: "videoPoster",
      title: "Video Poster Image",
      description: "Shown while the video is loading.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "badge", title: "Badge Text", type: "string" }),
    defineField({ name: "title", title: "Title Lines", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
  ],
});
