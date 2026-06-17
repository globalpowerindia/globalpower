import type { Metadata } from "next";
import { Archivo_Black, Manrope, DM_Sans } from "next/font/google";
import "./globals.css";
import SocialSidebar from "@/components/SocialSidebar";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import SmoothScroll from "@/components/SmoothScroll";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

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
    <html lang="en" className={`h-full ${archivoBlack.variable} ${manrope.variable} ${dmSans.variable}`}>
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
