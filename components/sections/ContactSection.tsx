"use client";

import { useState } from "react";
import Image from "next/image";

const faqs = [
  { q: "What is your warranty policy?", a: "All tools are normally have 6 months guaranteed warranty", open: true },
  { q: "How to claim warranty?", a: "Visit our store or contact us at +91 79428 02558 with your purchase invoice. We process claims within 3–5 working days." },
  { q: "How to find nearest service center?", a: "Call +91 79428 02558 or email hello@globalpowertools.in and we will direct you to the nearest authorized service center." },
  { q: "How to claim warranty?", a: "Contact us with your invoice and tool details either by phone or by visiting our store in Ernakulam." },
];

function FAQItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div>
      <button
        className="w-full flex items-center justify-between py-4 text-left border-b border-[#747474]/30"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[#00466c] font-['Manrope',sans-serif] font-semibold text-[16px]">{q}</span>
        <svg
          width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00466c" strokeWidth="2"
          className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>
      {open && (
        <div className="py-3 border-b border-[#747474]/30">
          <p className="text-dark-500 font-['Manrope',sans-serif] text-[16px] leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function ContactSection() {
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
              {/* Phone */}
              <li className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                  <Image src="/headphone.svg" alt="headset" width={28} height={28} />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#747474] sm:text-[16px]">Connect with us</p>
                  <p className="text-[16px] font-semibold text-dark-500 sm:text-[16px]">+91 79428 02558</p>
                </div>
              </li>
              {/* WhatsApp */}
              <li className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                  <Image src="/whatsapp.svg" alt="whatsapp" width={28} height={28} />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#747474] sm:text-[16px]">Chat via WhatsApp</p>
                  <p className="text-[16px] font-semibold text-dark-500 sm:text-[16px]">+91 9876543210</p>
                </div>
              </li>
              {/* Email */}
              <li className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                  <Image src="/circum_mail.svg" alt="email" width={28} height={28} />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#747474] sm:text-[16px]">Mail us on</p>
                  <p className="break-all text-[15px] font-semibold text-dark-500 sm:text-[16px] lg:text-[16px]">hello@globalpowertools.in</p>
                </div>
              </li>
              {/* Address */}
              <li className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                   <Image src="/shop.svg" alt="shop" width={28} height={28} />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#747474] sm:text-[16px]">Visit us at</p>
                  <p className="text-[15px] font-semibold text-dark-500 sm:text-[16px] lg:text-[16px]">Near, Saint Mathews Church Road VennalaPalarivattom, Ernakulam, Kerala 682028</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="hidden lg:block w-px bg-gray-200 self-stretch" />

          <div className="flex-1">
            <h2 className="mb-8 font-heading text-[18px] leading-none text-[#0d517d] uppercase lg:text-[32px]">
              FAQ&apos;s
            </h2>
            <p className="mb-8 text-[18px] font-medium leading-relaxed text-[#393939]">
              Have questions about our products or services? Our support team is always ready to assist you.
            </p>
            <div className="flex flex-col gap-0">
              {faqs.map((f, i) => (
                <FAQItem key={i} q={f.q} a={f.a} defaultOpen={f.open} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
