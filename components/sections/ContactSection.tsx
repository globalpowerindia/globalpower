"use client";

import { useState } from "react";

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
                <div className="w-12 h-12 sm:w-18 sm:h-17 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d83a29" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 sm:w-6 sm:h-6">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6 6l1.06-.94a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#747474] sm:text-[16px]">Connect with us</p>
                  <p className="text-[16px] font-semibold text-dark-500 sm:text-[16px]">+91 79428 02558</p>
                </div>
              </li>
              {/* WhatsApp */}
              <li className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-18 sm:h-17 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="#d83a29" className="w-5 h-5 sm:w-6 sm:h-6">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#747474] sm:text-[16px]">Chat via WhatsApp</p>
                  <p className="text-[16px] font-semibold text-dark-500 sm:text-[16px]">+91 9876543210</p>
                </div>
              </li>
              {/* Email */}
              <li className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-18 sm:h-17 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d83a29" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 sm:w-6 sm:h-6">
                    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[14px] font-medium text-[#747474] sm:text-[16px]">Mail us on</p>
                  <p className="break-all text-[15px] font-semibold text-dark-500 sm:text-[16px] lg:text-[16px]">hello@globalpowertools.in</p>
                </div>
              </li>
              {/* Address */}
              <li className="flex items-center gap-3 sm:gap-4">
                <div className="w-12 h-12 sm:w-18 sm:h-17 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#d83a29" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 sm:w-6 sm:h-6">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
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
