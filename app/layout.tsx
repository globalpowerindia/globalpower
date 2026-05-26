import type { Metadata } from "next";
import "./globals.css";
import SocialSidebar from "@/components/SocialSidebar";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Global Power Tools – Quality Tools, Proven Performance",
  description:
    "Global Power Tools – Kerala's leading importer and supplier of power tools. 30+ years of experience, authorized dealer for all top brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <script dangerouslySetInnerHTML={{ __html: "window.__gptIP=location.pathname" }} />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <SocialSidebar />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
