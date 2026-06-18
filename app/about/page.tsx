import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import AboutHeroSlideshow from "@/components/sections/AboutHeroSlideshow";
import AboutGallery from "@/components/sections/AboutGallery";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About Us – Global Power Tools",
  description:
    "Learn about Global Power Tools, our product range, service support, and wholesale capabilities across South India.",
};

export default async function AboutPage() {
  const content = await getSiteContent();
  const about = content.about;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white pt-21 lg:pt-22">
        {about.heroImages && about.heroImages.length > 0 ? (
          <section className="relative w-full aspect-16/5 overflow-hidden bg-blue-100">
            <AboutHeroSlideshow images={about.heroImages} />
          </section>
        ) : (
          <section className="relative w-full aspect-16/5 overflow-hidden bg-blue-100">
            <Image
              src={about.heroImage}
              alt="Global Power Tools team"
              fill
              className="object-cover pointer-events-none"
              priority
              sizes="100vw"
            />
          </section>
        )}

        <section className="py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <h1 className="font-heading text-[18px] uppercase leading-none text-blue-500 lg:text-[32px]">
                Who We Are?
              </h1>
            </ScrollReveal>
            <div className="mt-5 space-y-5 text-[15px] leading-[1.45] text-dark-500 lg:text-[18px]">
              {(about.intro ?? []).map((paragraph, i) => (
                <ScrollReveal key={paragraph} delay={120 + i * 80}>
                  <p>{paragraph}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-blue-500 py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <div className="text-center">
              <ScrollReveal>
                <h2 className="font-heading text-[18px] uppercase leading-none text-white lg:text-[32px]">
                  Our Product Range
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={120}>
                <p className="mx-auto mt-4 max-w-240 text-[13px] text-blue-100 lg:text-[15px]">
                  We offer a comprehensive portfolio of power tools designed to meet varying needs and budgets:
                </p>
              </ScrollReveal>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-3 lg:gap-8">
              {(about.productRanges ?? []).map((item, i) => (
                <ScrollReveal key={item.title} delay={200 + i * 100}>
                  <article className="text-center">
                    <div className="relative h-52 overflow-hidden rounded-[18px] lg:h-66.25">
                      <Image src={item.image} alt={item.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    </div>
                    <h3 className="mt-4 font-heading text-[18px] uppercase leading-none text-white lg:text-[18px]">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-xs text-[13px] leading-[1.45] text-blue-100 lg:text-[15px]">
                      {item.description}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <h2 className="font-heading text-[18px] uppercase leading-none text-blue-500 lg:text-[32px]">
                Production &amp; R&amp;D Excellence
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <p className="mt-5 text-[15px] leading-[1.45] text-dark-500 lg:text-[18px]">
                {about.excellenceIntro}
              </p>
            </ScrollReveal>

            <div className="mt-8 grid grid-cols-2 gap-px bg-[#e8e8e8] lg:grid-cols-4">
              {(about.excellenceItems ?? []).map(({ icon, title }, i) => (
                <ScrollReveal key={title} delay={220 + i * 80}>
                  <div className="flex flex-col items-center justify-center gap-5 bg-white px-5 py-8 text-center lg:min-h-47.5 lg:px-8">
                    <Image src={icon} alt="" width={60} height={60} className="object-contain" />
                    <p className="text-[13px] font-medium leading-[1.35] text-dark-500 lg:text-[15px]">{title}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-7 lg:pb-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <div className="grid gap-6 rounded-2xl bg-light-500 px-5 py-7 lg:grid-cols-[1fr_1.1fr] lg:gap-10 lg:px-10 lg:py-10">
              <div className="flex flex-col justify-center">
                <ScrollReveal>
                  <h2 className="font-heading text-[18px] uppercase leading-[0.95] text-blue-500 lg:text-[32px]">
                    Spare Parts &amp;<br />
                    Service<br />
                    Availability
                  </h2>
                </ScrollReveal>
                <ScrollReveal delay={130}>
                  <p className="mt-5 text-[15px] leading-[1.45] text-dark-500 lg:text-[18px]">
                    We understand that downtime impacts productivity. That&apos;s why we maintain a robust inventory of
                    genuine spare parts, ensuring quick replacements and minimal disruption to your operations.
                  </p>
                </ScrollReveal>
                <ul className="mt-6 space-y-4">
                  {(about.servicePoints ?? []).map((point, i) => (
                    <ScrollReveal key={point} delay={220 + i * 70}>
                      <li className="flex items-center gap-3 text-[14px] text-dark-500 lg:text-[16px]">
                        <Image src={about.serviceCheckIcon} alt="" width={20} height={20} className="shrink-0 object-contain" />
                        {point}
                      </li>
                    </ScrollReveal>
                  ))}
                </ul>
              </div>

              <ScrollReveal delay={150}>
                <div className="relative h-56 overflow-hidden rounded-2xl lg:h-100">
                  <Image src={about.serviceImage} alt="Spare parts and service availability" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 57vw" />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="pb-7 lg:pb-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <div className="overflow-hidden rounded-2xl lg:flex">
                <div className="relative min-h-52 lg:w-1/2">
                  <Image src={about.wholesaleImage} alt="Wholesale supply warehouse" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                </div>

                <div className="flex flex-col justify-center bg-blue-500 px-6 py-8 lg:w-1/2 lg:px-12 lg:py-12">
                  <h2 className="font-heading text-[18px] uppercase leading-[0.95] text-white lg:text-[32px]">
                    {about.wholesaleTitle?.[0]}<br />
                    {about.wholesaleTitle?.[1]}
                  </h2>
                  <p className="mt-5 text-[13px] leading-[1.45] text-blue-100 lg:text-[15px]">{about.wholesaleCopy}</p>
                  <a
                    href="/dealers-connect"
                    className="mt-7 inline-flex w-fit items-center gap-2 rounded-sm bg-red-500 px-6 py-3 text-[13px] font-extrabold uppercase text-white transition-colors hover:bg-[#b52d1f] lg:text-[15px]"
                  >
                    {/* <img src={about.wholesaleCtaIcon} alt="" className="h-5 w-5 object-contain" /> */}
                    Become A Dealer
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {about.galleryImages && about.galleryImages.length > 0 && (
          <AboutGallery images={about.galleryImages} />
        )}

        <section className="py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12">
                {(about.certifications ?? []).map(({ src, alt }) => (
                  <div key={alt} className="flex items-center justify-center">
                    <Image src={src} alt={alt} width={100} height={60} className="object-contain" />
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
