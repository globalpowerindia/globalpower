import { defineField, defineType } from "sanity";

export const mediaItemSchema = defineType({
  name: "mediaItem",
  title: "Media",
  type: "object",
  fields: [
    defineField({
      name: "type",
      title: "Media Type",
      type: "string",
      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video", value: "video" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "image",
    }),
    defineField({
      name: "imageAsset",
      title: "Image",
      description: "Size depends on placement — check the parent field's description for the recommended dimensions.",
      type: "image",
      options: { hotspot: true },
      hidden: ({ parent }) => (parent as { type?: string })?.type !== "image",
    }),
    defineField({
      name: "videoFile",
      title: "Video File",
      description: "MP4 (H.264), 1920×1080 px, 16:9 ratio, max 50 MB.",
      type: "file",
      options: { accept: "video/*" },
      hidden: ({ parent }) => (parent as { type?: string })?.type !== "video",
    }),
    defineField({
      name: "poster",
      title: "Poster Image",
      description: "Shown while the video loads. Match the video dimensions.",
      type: "image",
      options: { hotspot: true },
      hidden: ({ parent }) => (parent as { type?: string })?.type !== "video",
    }),
  ],
  preview: {
    select: { type: "type", imageAsset: "imageAsset" },
    prepare: ({ type, imageAsset }: { type?: string; imageAsset?: { asset?: unknown } }) => ({
      title: type === "video" ? "Video" : "Image",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      media: (imageAsset?.asset ? imageAsset : undefined) as any,
    }),
  },
});
