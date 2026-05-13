import { defineField, defineType } from "sanity";

export const footerPromiseSchema = defineType({
  name: "footerPromise",
  title: "Footer Promise",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "copy", title: "Copy", type: "text", rows: 2 }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      options: { list: ["value", "repair", "genuine"] },
    }),
  ],
  preview: {
    select: { title: "title" },
  },
});
