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
      title: "Image (single)",
      description: "600×600 px | 1:1 square. Used when no Slideshow is set.",
      type: "image",
    }),
    defineField({
      name: "slideItems",
      title: "Slideshow (Images & Videos)",
      description: "Auto-cycles through images and videos. Replaces the single Image above when set. Images: 600×600 px. Videos: MP4 (H.264), max 1 MB — compress at cloudconvert.com before uploading.",
      type: "array",
      of: [
        {
          type: "object",
          name: "slideImageItem",
          title: "Image",
          fields: [
            defineField({ name: "image", title: "Image", type: "image" }),
          ],
          preview: {
            prepare: () => ({ title: "Image slide" }),
          },
        },
        {
          type: "object",
          name: "slideVideoItem",
          title: "Video",
          fields: [
            defineField({
              name: "video",
              title: "Video",
              description: "MP4 (H.264), max 1 MB. Compress at cloudconvert.com before uploading.",
              type: "file",
              options: { accept: "video/*" },
            }),
          ],
          preview: {
            prepare: () => ({ title: "Video slide" }),
          },
        },
      ],
    }),
  ],
});
