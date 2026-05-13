import { defineField, defineType } from "sanity";

export const footerLinkSchema = defineType({
  name: "footerLink",
  title: "Footer Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({ name: "href", title: "URL", type: "string" }),
  ],
  preview: {
    select: { title: "label", subtitle: "href" },
  },
});
