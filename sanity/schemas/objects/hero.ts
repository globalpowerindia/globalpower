import { defineField, defineType } from "sanity";

export const heroSchema = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({
      name: "slides",
      title: "Slideshow (Multiple Images / Videos)",
      description: "Upload multiple images or videos for an auto-sliding hero background. When set, replaces the single Image / Video fields below.",
      type: "array",
      of: [{ type: "mediaItem" }],
    }),
    defineField({ name: "image", title: "Background Image (single)", type: "image" }),
    defineField({
      name: "video",
      title: "Background Video (single)",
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
