import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSiteContent } from "@/lib/site-content";
import StoreCard from "./store-card";

export async function generateMetadata(): Promise<Metadata> {
  const { visitStore } = await getSiteContent();
  return { title: visitStore.seoTitle, description: visitStore.seoDescription };
}

export default async function VisitStorePage() {
  const content = await getSiteContent();
  return <><Navbar /><main className="flex-1 pt-21 lg:pt-22"><StoreCard content={content.visitStore} /></main><Footer content={content.footer} /></>;
}
