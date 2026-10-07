import { defineField, defineType } from "sanity";
import { fallbackVisitStore } from "../../../lib/visit-store-content";

const text = (name: keyof typeof fallbackVisitStore, title: string, multiline = false) => defineField({
  name, title, type: multiline ? "text" : "string",
  initialValue: String(fallbackVisitStore[name]),
});
const phone = (name: string, title: string) => defineField({ name, title, type: "string", description: "Include country code, e.g. +917034127770.", validation: rule => rule.regex(/^\+?[\d\s().-]{7,25}$/).error("Enter a phone number including the country code.") });
const image = (name: string, title: string) => defineField({ name, title, type: "image", options: { hotspot: true } });

export const visitStoreSchema = defineType({
  name: "visitStore", title: "Visit Store / Digital Business Card", type: "object",
  description: "Content for /visit-store. Publish changes to update the website. Missing fields use the original store details; empty image lists hide those sections.",
  fields: [
    text("seoTitle", "Search title"), text("seoDescription", "Search description", true),
    text("eyebrow", "Page overline"), text("heading", "Page heading"), text("introduction", "Page introduction", true),
    text("brand", "Brand label"),
    defineField({ ...text("name", "Business name"), validation: rule => rule.required() }),
    text("certification", "Certification"), image("logo", "Business logo"),
    defineField({ name: "slides", title: "Banner slides", type: "array", of: [{ type: "image", options: { hotspot: true } }], description: "Upload, reorder or remove slides. Any number of slides is supported." }),
    phone("phone", "Main phone"), phone("whatsapp", "WhatsApp number"),
    defineField({ name: "email", title: "Public email address", type: "string", validation: rule => rule.email() }),
    text("address", "Full address", true),
    defineField({ name: "mapUrl", title: "Google Maps link", type: "url", validation: rule => rule.uri({ scheme: ["https"] }) }),
    defineField({ name: "website", title: "Website for saved contact", type: "url", validation: rule => rule.uri({ scheme: ["https", "http"] }) }),
    defineField({ name: "socialLinks", title: "Social links", type: "array", of: [{ type: "object", name: "storeSocial", fields: [
      defineField({ name: "label", title: "Label", type: "string", validation: rule => rule.required() }),
      defineField({ name: "href", title: "URL", type: "url", validation: rule => rule.required().uri({ scheme: ["https", "http"] }) }),
    ], preview: { select: { title: "label", subtitle: "href" } } }] }),
    text("connectEyebrow", "Inquiry panel overline"), text("connectHeading", "Inquiry panel heading"), text("connectDescription", "Inquiry panel description", true),
    defineField({ name: "catalogue", title: "Product catalogue (PDF)", type: "file", options: { accept: "application/pdf" } }),
    text("servicesDescription", "Services description", true),
    defineField({ name: "departments", title: "Department contacts", type: "array", of: [{ type: "object", name: "storeDepartment", fields: [
      defineField({ name: "label", title: "Department", type: "string", validation: rule => rule.required() }),
      defineField({ ...phone("phone", "Phone"), validation: rule => rule.required().regex(/^\+?[\d\s().-]{7,25}$/) }),
    ], preview: { select: { title: "label", subtitle: "phone" } } }] }),
    defineField({ name: "gallery", title: "Gallery images", type: "array", of: [{ type: "image", options: { hotspot: true } }], description: "Upload and drag to reorder. An empty list hides the gallery." }),
    text("gstin", "GSTIN"), text("msme", "MSME registration"),
    defineField({ name: "showPayments", title: "Show payment section", type: "boolean", initialValue: true }),
    text("accountName", "Bank account name"), text("accountNumber", "Bank account number"), text("ifsc", "IFSC"), text("bankName", "Bank name"), text("bankBranch", "Bank branch"), text("upiId", "UPI ID"),
    image("paymentQR", "Payment QR image"),
    text("inquiryDescription", "Inquiry form introduction", true),
  ],
});
