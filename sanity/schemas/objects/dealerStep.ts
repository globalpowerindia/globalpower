import { defineField, defineType } from "sanity";

export const dealerStepSchema = defineType({
  name: "dealerStep",
  title: "Dealer Step",
  type: "object",
  fields: [
    defineField({ name: "n", title: "Step Number", type: "string", description: "e.g. 1." }),
    defineField({ name: "title", title: "Title", type: "string" }),
    defineField({ name: "desc", title: "Description", type: "text", rows: 2 }),
  ],
  preview: {
    select: { title: "title", subtitle: "n" },
  },
});
