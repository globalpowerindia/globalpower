"use client";
import Image from "next/image";
import type { SiteContent } from "@/lib/site-content";
import ScrollReveal from "../ScrollReveal";
import { useScrollCarousel } from "@/hooks/useScrollCarousel";
import { CarouselArrow } from "@/components/ui/CarouselArrow";

export default function TestimonialsSection({
  content,
}: {
  content: SiteContent["home"]["testimonials"];
}) {
  const { ref, canLeft, canRight, scrollTo, dragProps } = useScrollCarousel(300);

  return (
    <section className="flex flex-col overflow-hidden lg:min-h-[580px] lg:flex-row">
      <div className="relative min-h-[360px] w-full lg:w-[38%] lg:min-h-full">
        <Image
          src={content.heroPhoto}
          alt="Worker using grinder"
          fill
          className="object-cover object-center"
          priority
          sizes="(max-width: 1024px) 100vw, 38vw"
        />
        <div className="absolute inset-0 bg-black/10" />

        <div className="absolute bottom-8 left-8 flex flex-col items-start uppercase leading-tight lg:bottom-[42px] lg:left-[64px]">
          <p className="font-heading text-3xl text-white lg:text-[42px]">
            {content.heroMetric}
          </p>
          <p className="font-heading text-xl text-[#e6edf0] lg:text-[28px]">
            {content.heroMetricLabel}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-hidden bg-[#eaf3f7] px-4 py-10 sm:px-6 lg:px-[68px] lg:py-12">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start xl:justify-between">
            <h2 className="max-w-[260px] font-heading text-[18px] leading-[0.95] text-[#0d517d] uppercase lg:text-[32px]">
              Voices of Trust
            </h2>

            <div className="flex items-center gap-6 lg:gap-9">
              <div className="flex items-center gap-3">
                <span className="font-dm-sans text-[44px] font-bold leading-none text-black lg:text-[48px]">
                  {content.googleRating}
                </span>
                <Image src={content.googleImage} alt="Google" width={120} height={42} className="h-8 lg:h-[42px] w-auto object-contain" />
              </div>

              <div className="hidden h-[54px] w-px bg-gray-400/50 sm:block" />

              <div className="flex items-center gap-3">
                <span className="font-dm-sans text-[44px] font-bold leading-none text-black lg:text-[48px]">
                  {content.metaRating}
                </span>
                <Image src={content.metaImage} alt="Meta" width={120} height={36} className="h-7 lg:h-[36px] w-auto object-contain" />
              </div>
            </div>
          </div>
          <ScrollReveal>
            <div className="relative">
              {canLeft && <CarouselArrow dir="left" onClick={() => scrollTo("left")} />}
              <div
                ref={ref}
                {...dragProps}
                data-lenis-prevent
                className="flex gap-4 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none"
              >
              {(content.reviews ?? []).map((r, i) => (
                <div
                  key={i}
                  className="flex min-h-[330px] w-[282px] shrink-0 snap-start flex-col justify-between rounded-[18px] border border-[#cfd8de] bg-white p-6 lg:w-[286px]"
                >
                  <div>
                    <h3 className="mb-4 font-heading text-[16px] uppercase leading-[1.02] tracking-tight text-black">
                      {r.company}
                    </h3>
                    <p className="text-[14px] leading-[1.45] text-[#141414] opacity-90">
                      {r.text}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <Image
                      src={r.avatar}
                      alt={r.author}
                      width={48}
                      height={48}
                      className="h-[48px] w-[48px] rounded-[10px] object-cover"
                    />
                    <div className="flex flex-col">
                      <span className="text-[14px] font-bold leading-tight text-[#141414] lg:text-[16px]">
                        {r.author}
                      </span>
                      <span className="text-[12px] text-[#393939] lg:text-[13px]">
                        {r.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              <div className="w-2 shrink-0 lg:w-4" />
              </div>
              {canRight && <CarouselArrow dir="right" onClick={() => scrollTo("right")} />}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
