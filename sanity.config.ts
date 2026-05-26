import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemas";

const DOC_ID = "siteContent";

export default defineConfig({
  name: "global-power-tools",
  title: "Global Power Tools CMS",
  basePath: "/studio",

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Site")
          .items([
            S.listItem()
              .title("Site Content")
              .id(DOC_ID)
              .child(
                S.document()
                  .title("Site Content")
                  .schemaType("siteContent")
                  .documentId(DOC_ID)
              ),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },

  studio: {
    components: {
      logo: () => null,
    },
  },
});
