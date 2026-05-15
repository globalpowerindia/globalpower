"use client";

import { useState } from "react";
import Image from "next/image";
import type { ContactKind, ContactMethod, FAQ } from "@/lib/site-content";

const iconMap: Record<ContactKind, string> = {
  phone: "/headphone.svg",
  whatsapp: "/whatsapp.svg",
  email: "/circum_mail.svg",
  map: "/shop.svg",
};

function FAQItem({ question, answer, defaultOpen }: FAQ) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button
        className="w-full flex items-center justify-between py-4 text-left border-b border-[#747474]/30"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[#00466c] font-['Manrope',sans-serif] font-semibold text-[16px]">{question}</span>
        <svg
          width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00466c" strokeWidth="2"
          className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>
      {open && (
        <div className="py-3 border-b border-[#747474]/30">
          <p className="text-dark-500 font-['Manrope',sans-serif] text-[16px] leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function ContactSection({
  contacts,
  faqs,
}: {
  contacts: ContactMethod[];
  faqs: FAQ[];
}) {
  return (
    <section className="bg-white py-[58px] lg:py-[64px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[68px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-[96px]">

          {/* Left – Contact */}
          <div className="flex-1">
            <h2 className="mb-10 font-heading text-[18px] leading-none text-[#0d517d] uppercase lg:text-[32px]">
              Our contact center
            </h2>
            <ul className="flex flex-col gap-8">
              {contacts.map((contact) => (
                <li key={contact.kind} className="flex items-center gap-3 sm:gap-4">
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 sm:gap-4"
                  >
                    <div className="w-12 h-12 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                      <Image src={iconMap[contact.kind]} alt={contact.label} width={28} height={28} />
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-dark-300 sm:text-[16px]">{contact.label}</p>
                      <p className="break-all text-[15px] font-semibold text-dark-500 sm:text-[16px] lg:text-[16px]">{contact.value}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:block w-px bg-gray-200 self-stretch" />

          {/* Right – FAQs */}
          <div className="flex-1">
            <h2 className="mb-8 font-heading text-[18px] leading-none text-[#0d517d] uppercase lg:text-[32px]">
              FAQ&apos;s
            </h2>
            <p className="mb-8 text-[18px] font-medium leading-relaxed text-dark-400">
              Have questions about our products or services? Our support team is always ready to assist you.
            </p>
            <div className="flex flex-col gap-0">
              {faqs.map((faq, i) => (
                <FAQItem key={i} {...faq} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
