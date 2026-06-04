import { Fragment } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DealersHero from "@/components/DealersHero";
import WhyPartner from "@/components/WhyPartner";
import DealerEnquireForm from "@/components/DealerEnquireForm";
import ContactCenter from "@/components/ContactCenter";
import ScrollReveal from "@/components/ScrollReveal";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Dealers Connect – Global Power Tools",
  description:
    "Partner with Global India Power — grow your business with South India's leading power tool distributor. Apply to become an authorized dealer.",
};

function ArrowRight() {
  return (
    <div className="hidden lg:flex items-center self-stretch shrink-0 px-1">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6 text-red-500/50">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
      </svg>
    </div>
  );
}

export default async function DealersPage() {
  const content = await getSiteContent();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white pt-21 lg:pt-22">

        {/* ── Hero ── */}
        <DealersHero image={content.dealers.heroImage} />

        {/* ── Partner With Us ── */}
        <ScrollReveal>
          <WhyPartner cards={content.dealers.partnerCards} />
        </ScrollReveal>

        {/* ── Enquire Now ── */}
        <ScrollReveal>
          <DealerEnquireForm image={content.dealers.enquireFormImage} />
        </ScrollReveal>

        {/* ── How It Works ── */}
        <section className="bg-light-500 py-7 lg:py-11.5">
          <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
            <ScrollReveal>
              <h2 className="font-heading text-[18px] uppercase leading-none text-blue-500 lg:text-[32px]">
                How It Works
              </h2>
            </ScrollReveal>

            <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-4">
              {(content.dealers.steps ?? []).map((step, i) => (
                <Fragment key={step.n}>
                  <ScrollReveal delay={120 + i * 100} className="flex-1">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <span className="font-heading text-[34px] text-blue-500 lg:text-[42px]">{step.n}</span>
                      <p className="text-[13px] font-bold uppercase text-blue-500 lg:text-[14px]">{step.title}</p>
                      <p className="text-[12px] leading-[1.4] text-dark-300 lg:text-[13px]">{step.desc}</p>
                    </div>
                  </ScrollReveal>
                  {i < (content.dealers.steps ?? []).length - 1 && <ArrowRight />}
                </Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact Center ── */}
        <ScrollReveal>
          <ContactCenter contacts={content.contact.contacts} />
        </ScrollReveal>

      </main>
      <Footer content={content.footer} />
    </>
  );
}
