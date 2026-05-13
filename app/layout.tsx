import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import SocialSidebar from "@/components/SocialSidebar";
import SmoothScroll from "@/components/SmoothScroll";
import IntroVideo from "@/components/IntroVideo";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Global Power Tools – Quality Tools, Proven Performance",
  description:
    "Global Power Tools – Kerala's leading importer and supplier of power tools. 30+ years of experience, authorized dealer for all top brands.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [content, cookieStore] = await Promise.all([
    getSiteContent(),
    cookies(),
  ]);

  const introPlayed = cookieStore.has("gpt_intro_played");
  const showIntro = !!content.launchVideo && !introPlayed;

  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        {showIntro && <IntroVideo src={content.launchVideo} />}
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <SocialSidebar />
      </body>
    </html>
  );
}
