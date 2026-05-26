import { defineField, defineType } from "sanity";

export const heroSchema = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({
      name: "slides",
      title: "Slideshow (Multiple Images / Videos)",
      description: "Auto-sliding hero background. Replaces the single Image / Video below when set. Each item: 1920×1080 px | 16:9 ratio.",
      type: "array",
      of: [{ type: "mediaItem" }],
    }),
    defineField({
      name: "image",
      title: "Background Image (single)",
      description: "1920×1080 px | 16:9 ratio.",
      type: "image",
    }),
    defineField({
      name: "video",
      title: "Background Video (single)",
      description: "Plays as the hero background instead of the image. MP4 (H.264), 1920×1080 px, 16:9 ratio, max 50 MB.",
      type: "file",
      options: { accept: "video/*" },
    }),
    defineField({
      name: "videoPoster",
      title: "Video Poster Image",
      description: "Shown while the video is loading. 1920×1080 px | 16:9 ratio.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "badge", title: "Badge Text", type: "string" }),
    defineField({ name: "title", title: "Title Lines", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
  ],
});
