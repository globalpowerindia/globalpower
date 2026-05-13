import { defineField, defineType } from "sanity";

export const heroSchema = defineType({
  name: "hero",
  title: "Hero",
  type: "object",
  fields: [
    defineField({ name: "image", title: "Background Image", type: "image" }),
    defineField({ name: "badge", title: "Badge Text", type: "string" }),
    defineField({ name: "title", title: "Title Lines", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
  ],
});
