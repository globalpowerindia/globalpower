import Image from "next/image";
import type { HeroContent } from "@/lib/site-content";
import HeroSlideshow from "./HeroSlideshow";

export default function HeroSection({ content }: { content: HeroContent }) {
  return (
    <section className="w-full">
      <div className="relative w-full aspect-16/7 overflow-hidden bg-blue-100">
        {content.slides && content.slides.length > 0 ? (
          <HeroSlideshow slides={content.slides} />
        ) : content.video ? (
          <video
            src={content.video}
            poster={content.videoPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover block pointer-events-none"
          />
        ) : (
          <Image
            src={content.image}
            alt="Global Power Tools Showroom"
            fill
            className="object-cover pointer-events-none"
            priority
            sizes="100vw"
          />
        )}

        {/* Overlay card — md and up only */}
        <div className="hidden md:block absolute left-6 bottom-4 z-10 w-82.5 lg:left-5.5 lg:bottom-5 lg:w-125">
          <HeroCard content={content} />
        </div>
      </div>

      {/* Mobile-only card — sits below the image, not overlaid */}
      <div className="md:hidden bg-white px-4 py-5 shadow-[0_4px_16px_rgba(6,38,74,0.10)]">
        <HeroCard content={content} />
      </div>
    </section>
  );
}

function HeroCard({ content }: { content: HeroContent }) {
  return (
    <div className="rounded-sm bg-white px-5 py-4 shadow-[0_16px_34px_rgba(6,38,74,0.14)] lg:px-6 lg:py-5">
      <div className="mb-3 inline-flex rounded-md border border-[#d7e4ea] bg-[#eef5f9] px-2.5 py-1">
        <span className="text-[11px] font-semibold text-blue-400">{content.badge}</span>
      </div>

      <h1 className="font-heading text-[22px] leading-[0.98] text-[#0d517d] uppercase lg:text-[32px]">
        {(content.title ?? []).map((line, index) => (
          <span key={line}>
            {line}
            {index < (content.title ?? []).length - 1 && <br />}
          </span>
        ))}
      </h1>

      <p className="mt-3 text-[12px] leading-[1.35] text-[#2c2c2c] lg:mt-4 lg:text-[15px]">
        {content.description}
      </p>
    </div>
  );
}
