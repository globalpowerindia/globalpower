import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Make in India – Global Power Tools",
  description:
    "Global India Power Tools Company — committed to manufacturing, innovation, and supply chain built proudly in India.",
};

function AddressBlock({ lines }: { lines: string[] }) {
  return (
    <p className="text-[13px] leading-[1.5] text-dark-500 lg:text-[15px]">
      <strong>{lines[0]}</strong>
      <br />
      {lines.slice(1).map((line) => (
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
        <section className="relative w-full">
          <img
            src={page.heroImage}
            alt="Make in India – Global Power Tools"
            className="w-full object-cover object-center aspect-video sm:aspect-16/7 lg:aspect-16/5"
          />
        </section>

        <section className="py-6 lg:py-8">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <div className="grid items-center gap-6 rounded-lg bg-light-500 px-5 py-6 lg:grid-cols-[1fr_1fr] lg:gap-11.25 lg:px-10 lg:py-8">
              <div className="flex flex-col items-center">
                <div className="relative h-44 w-full max-w-120 overflow-hidden lg:h-65">
                  <img
                    src={page.lionImage}
                    alt="Make In India emblem"
                    className="absolute max-w-none pointer-events-none"
                    style={{ height: "131.56%", left: "-0.04%", top: "-13.13%", width: "100.07%" }}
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
          </div>
        </section>

        <section className="pb-6 lg:pb-8">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <h2 className="font-heading text-[22px] uppercase leading-none text-blue-500 lg:text-[34px]">
              {page.builtTitle}
            </h2>
            <p className="mt-4 max-w-240 text-[14px] leading-[1.45] text-dark-500 lg:text-[17px]">{page.builtCopy}</p>

            <h3 className="mt-7 font-heading text-[16px] uppercase text-blue-500 lg:text-[22px]">
              Our Manufacturing Strength
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {page.strengthCards.map(({ label, red }) => (
                <div
                  key={label}
                  className={`min-h-35 flex flex-col items-center justify-center gap-4 rounded-2xl p-4 text-center lg:min-h-40 ${
                    red ? "bg-red-500" : "bg-blue-500"
                  }`}
                >
                  <img src={page.verifiedIcon} alt="" className="h-6 w-6 object-contain" />
                  <p className="text-[13px] font-semibold leading-snug text-white lg:text-[13px]">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 h-44 w-full overflow-hidden rounded-2xl lg:h-105">
              <img src={page.factoryImage} alt="Manufacturing facility" className="h-full w-full object-cover" />
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-light-500 py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <h2 className="mb-6 font-heading text-[22px] uppercase text-blue-500 lg:text-[34px]">
              Make in India Crafts
            </h2>
          </div>
          <div className="relative flex overflow-hidden">
            <div className="animate-marquee flex shrink-0 gap-0">
              {[...page.brandLogos, ...page.brandLogos].map((src, i) => (
                <div key={i} className="flex h-35 w-47.5 shrink-0 items-center justify-center bg-white p-5 lg:h-47.5 lg:w-65">
                  <img src={src} alt={`Brand ${(i % page.brandLogos.length) + 1}`} className="max-h-full max-w-full object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-blue-500 py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <h2 className="font-heading text-[22px] uppercase text-white lg:text-[34px]">
              Innovation &amp; Technical Excellence
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.innovationCards.map(({ src, caption }) => (
                <div key={caption} className="flex flex-col items-center gap-4">
                  <div className="h-48 w-full overflow-hidden rounded-[18px] lg:h-66.25">
                    <img src={src} alt={caption} className="h-full w-full object-cover" />
                  </div>
                  <p className="text-center text-[13px] font-bold leading-snug text-white lg:text-[15px]">{caption}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <h2 className="font-heading text-[22px] uppercase leading-none text-blue-500 lg:text-[34px]">
              Infrastructure &amp; Operational Presence
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              <div className="flex flex-col gap-3">
                <p className="font-heading text-[12px] uppercase text-dark-300 lg:text-[14px]">Head Office</p>
                <AddressBlock lines={page.infrastructure.headOffice} />
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-heading text-[12px] uppercase text-dark-300 lg:text-[14px]">Authorized Dealer</p>
                <p className="text-[13px] leading-[1.5] text-dark-500 lg:text-[15px]">
                  {page.infrastructure.authorizedDealer.map((line) => (
                    <span key={line}>
                      {line}
                      <br />
                    </span>
                  ))}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-heading text-[12px] uppercase text-dark-300 lg:text-[14px]">Warehouses</p>
                <div className="flex flex-col gap-4 text-[13px] leading-[1.5] text-dark-500 lg:text-[15px]">
                  {page.infrastructure.warehouses.map((warehouse) => (
                    <AddressBlock key={warehouse[0]} lines={warehouse} />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <p className="font-heading text-[12px] uppercase text-dark-300 lg:text-[14px]">Manufacturing &amp; Assembly</p>
                <div className="flex flex-col gap-4 text-[13px] leading-[1.5] text-dark-500 lg:text-[15px]">
                  {page.infrastructure.manufacturing.map((facility) => (
                    <AddressBlock key={facility[0]} lines={facility} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer content={content.footer} />
    </>
  );
}
