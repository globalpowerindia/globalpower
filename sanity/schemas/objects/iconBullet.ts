import { defineField, defineType } from "sanity";

export const iconBulletSchema = defineType({
  name: "iconBullet",
  title: "Icon Bullet",
  type: "object",
  fields: [
    defineField({ name: "icon", title: "Icon Image", type: "image" }),
    defineField({ name: "title", title: "Title", type: "string" }),
  ],
  preview: {
    select: { title: "title" },
  },
});
