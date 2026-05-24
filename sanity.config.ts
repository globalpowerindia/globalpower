import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemas";

const DOC_ID = "siteContent";

function siteDoc(S: Parameters<Parameters<typeof structureTool>[0]["structure"]>[0], title: string) {
  return S.document().title(title).schemaType("siteContent").documentId(DOC_ID);
}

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
          .title("Sections")
          .items([
            S.listItem()
              .title("Global Settings")
              .id("global")
              .child(siteDoc(S, "Global Settings")),

            S.divider(),

            S.listItem()
              .title("Home Page")
              .id("home")
              .child(siteDoc(S, "Home Page")),

            S.listItem()
              .title("Products Page")
              .id("products")
              .child(siteDoc(S, "Products Page")),

            S.listItem()
              .title("About Us Page")
              .id("about")
              .child(siteDoc(S, "About Us Page")),

            S.listItem()
              .title("Make in India Page")
              .id("makeInIndia")
              .child(siteDoc(S, "Make in India Page")),

            S.listItem()
              .title("Contact Page")
              .id("contact")
              .child(siteDoc(S, "Contact Page")),

            S.listItem()
              .title("Dealers Connect Page")
              .id("dealers")
              .child(siteDoc(S, "Dealers Connect Page")),

            S.divider(),

            S.listItem()
              .title("Footer")
              .id("footer")
              .child(siteDoc(S, "Footer")),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
