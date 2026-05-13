import { defineField, defineType } from "sanity";

export const contactMethodSchema = defineType({
  name: "contactMethod",
  title: "Contact Method",
  type: "object",
  fields: [
    defineField({
      name: "kind",
      title: "Type",
      type: "string",
      options: { list: ["phone", "whatsapp", "email", "map"] },
    }),
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({ name: "value", title: "Display Value", type: "string" }),
    defineField({ name: "href", title: "Link (href)", type: "string" }),
  ],
  preview: {
    select: { title: "label", subtitle: "value" },
  },
});
