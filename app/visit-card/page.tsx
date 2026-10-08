import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSiteContent } from "@/lib/site-content";
import styles from "./store.module.css";
import StoreCard from "./store-card";

export async function generateMetadata(): Promise<Metadata> {
  const { visitStore } = await getSiteContent();
  return { title: visitStore.seoTitle, description: visitStore.seoDescription };
}

export default async function VisitStorePage() {
  const content = await getSiteContent();
  return <><div className={styles.siteChrome}><Navbar /></div><main className={styles.main}><StoreCard content={content.visitStore} /></main><div className={styles.siteChrome}><Footer content={content.footer} /></div></>;
}
