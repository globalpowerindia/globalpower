import type { ReactElement } from "react";
import type { PartnerCard } from "@/lib/site-content";

const iconMap: Record<PartnerCard["icon"], ReactElement> = {
  globe: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="h-10 w-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
  tools: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="h-10 w-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l5.654-4.654m5.546-4.046l-1.207.765m0 0a3 3 0 00-2.25 2.25l-.766 1.208m-5.658 5.653a3 3 0 01-4.243-4.243" />
    </svg>
  ),
  pricing: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="h-10 w-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  support: (
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" className="h-10 w-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V20l4.155-4.155" />
    </svg>
  ),
};

export default function WhyPartner({ cards }: { cards: PartnerCard[] }) {
  return (
    <section className="bg-white py-7 lg:py-11.5">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <h2 className="font-heading text-[18px] uppercase leading-none text-blue-500 lg:text-[32px]">
          Partner with Global India Power
        </h2>
        <p className="mt-4 max-w-3xl text-[13px] leading-[1.45] text-dark-500 lg:text-[15px]">
          Join one of South India&apos;s leading power tool distributors and grow your business with
          reliable products, competitive pricing, and strong supply support.
        </p>

        <h3 className="mt-7 font-heading text-[16px] uppercase text-blue-500 lg:text-[18px]">
          Why Partner with Us?
        </h3>

        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4">
          {cards.map(({ title, desc, red, icon }) => (
            <div
              key={title}
              className={`flex flex-col items-center justify-center gap-5 px-5 py-10 text-center lg:min-h-65 ${
                red ? "bg-red-500" : "bg-blue-500"
              }`}
            >
              {iconMap[icon]}
              <div className="flex flex-col gap-2">
                <p className="font-heading text-[12px] uppercase text-white lg:text-[13px]">{title}</p>
                <p className="text-[11px] leading-relaxed text-white/80 lg:text-[13px]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
