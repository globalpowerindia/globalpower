import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Make in India – Global Power Tools",
  description:
    "Global India Power Tools Company — committed to manufacturing, innovation, and supply chain built proudly in India.",
};

function AddressBlock({ lines }: { lines: string[] }) {
  const safeLines = lines ?? [];
  return (
    <p className="text-[13px] leading-normal text-dark-500 lg:text-[15px]">
      <strong>{safeLines[0]}</strong>
      <br />
      {safeLines.slice(1).map((line) => (
        <span key={line}>
          {line}
          <br />
        </span>
      ))}
    </p>
  );
}

export default async function MakeInIndiaPage() {
  const content = await getSiteContent();
  const page = content.makeInIndia;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white pt-21 lg:pt-22">
        <section className="relative w-full aspect-16/5 overflow-hidden bg-blue-100">
          {page.heroVideo ? (
            <video
              src={page.heroVideo}
              poster={page.heroVideoPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover block pointer-events-none"
            />
          ) : (
            <Image
              src={page.heroImage}
              alt="Make in India – Global Power Tools"
              fill
              className="object-cover pointer-events-none"
              priority
              sizes="100vw"
            />
          )}
        </section>

        <section className="py-6 lg:py-8">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <div className="grid items-center gap-6 rounded-lg bg-light-500 px-5 py-6 lg:grid-cols-[1fr_1fr] lg:gap-11.25 lg:px-10 lg:py-8">
                <div className="flex flex-col items-center">
                  <div className="relative h-44 w-full max-w-120 overflow-hidden lg:h-65">
                    <Image
                      src={page.lionImage}
                      alt="Make In India emblem"
                      width={560}
                      height={381}
                      className="absolute max-w-none pointer-events-none"
                      style={{ height: "131.56%", left: "-0.04%", top: "-13.13%", width: "100.07%" }}
                      sizes="(max-width: 1024px) 100vw, 560px"
                    />
                  </div>
                  <p className="mt-2 text-center font-heading text-[22px] uppercase leading-none lg:text-[34px]">
                    <span style={{ color: "#d94703" }}>MAKE</span>{" "}
                    <span style={{ color: "#cccccc" }}>IN</span>{" "}
                    <span style={{ color: "#32b31b" }}>INDIA</span>
                  </p>
                </div>

                <div className="flex flex-col gap-4 lg:gap-5">
                  <h1 className="font-heading text-[22px] uppercase leading-tight text-blue-500 lg:text-[34px]">
                    {page.introTitle}
                  </h1>
                  <p className="text-[14px] leading-[1.45] text-dark-500 lg:text-[17px]">{page.introCopy}</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="pb-6 lg:pb-8">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <h2 className="font-heading text-[22px] uppercase leading-none text-blue-500 lg:text-[34px]">
                {page.builtTitle}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <p className="mt-4 max-w-240 text-[14px] leading-[1.45] text-dark-500 lg:text-[17px]">{page.builtCopy}</p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <h3 className="mt-7 font-heading text-[16px] uppercase text-blue-500 lg:text-[22px]">
                Our Manufacturing Strength
              </h3>
            </ScrollReveal>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {(page.strengthCards ?? []).map(({ label, red }, i) => (
                <ScrollReveal key={label} delay={280 + i * 60}>
                  <div className={`min-h-35 flex flex-col items-center justify-center gap-4 rounded-2xl p-4 text-center lg:min-h-40 ${red ? "bg-red-500" : "bg-blue-500"}`}>
                    <Image src={page.verifiedIcon} alt="" width={24} height={24} className="object-contain" />
                    <p className="text-[13px] font-semibold leading-snug text-white">{label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={150}>
              <div className="mt-4 relative h-44 w-full overflow-hidden rounded-2xl lg:h-105">
                {page.factoryVideo ? (
                  <video
                    src={page.factoryVideo}
                    poster={page.factoryVideoPoster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image src={page.factoryImage} alt="Manufacturing facility" fill className="object-cover" sizes="100vw" />
                )}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="overflow-hidden bg-light-500 py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <h2 className="mb-6 font-heading text-[22px] uppercase text-blue-500 lg:text-[34px]">
                Make in India Crafts
              </h2>
            </ScrollReveal>
          </div>
          <div className="relative flex overflow-hidden">
            <div className="animate-marquee flex shrink-0 gap-0">
              {[...(page.brandLogos ?? []), ...(page.brandLogos ?? [])].map((src, i) => (
                <div key={i} className="flex h-35 w-47.5 shrink-0 items-center justify-center bg-white p-5 lg:h-47.5 lg:w-65">
                  <Image src={src} alt={`Brand ${(i % (page.brandLogos ?? []).length) + 1}`} width={220} height={150} className="max-h-full max-w-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-blue-500 py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <h2 className="font-heading text-[22px] uppercase text-white lg:text-[34px]">
                Innovation &amp; Technical Excellence
              </h2>
            </ScrollReveal>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {(page.innovationCards ?? []).map(({ src, caption }, i) => (
                <ScrollReveal key={caption} delay={120 + i * 100}>
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative h-48 w-full overflow-hidden rounded-[18px] lg:h-66.25">
                      <Image src={src} alt={caption} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                    </div>
                    <p className="text-center text-[13px] font-bold leading-snug text-white lg:text-[15px]">{caption}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <h2 className="font-heading text-[22px] uppercase leading-none text-blue-500 lg:text-[34px]">
                Infrastructure &amp; Operational Presence
              </h2>
            </ScrollReveal>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {[
                { label: "Head Office", content: <AddressBlock lines={page.infrastructure.headOffice ?? []} /> },
                { label: "Authorized Dealer", content: (
                  <p className="text-[13px] leading-normal text-dark-500 lg:text-[15px]">
                    {(page.infrastructure.authorizedDealer ?? []).map((line) => (
                      <span key={line}>{line}<br /></span>
                    ))}
                  </p>
                )},
                { label: "Warehouses", content: (
                  <div className="flex flex-col gap-4 text-[13px] leading-normal text-dark-500 lg:text-[15px]">
                    {(page.infrastructure.warehouses ?? []).map((w) => <AddressBlock key={w[0]} lines={w} />)}
                  </div>
                )},
                { label: "Manufacturing & Assembly", content: (
                  <div className="flex flex-col gap-4 text-[13px] leading-normal text-dark-500 lg:text-[15px]">
                    {(page.infrastructure.manufacturing ?? []).map((f) => <AddressBlock key={f[0]} lines={f} />)}
                  </div>
                )},
              ].map(({ label, content }, i) => (
                <ScrollReveal key={label} delay={120 + i * 100}>
                  <div className="flex flex-col gap-3">
                    <p className="font-heading text-[12px] uppercase text-dark-300 lg:text-[14px]">{label}</p>
                    {content}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
