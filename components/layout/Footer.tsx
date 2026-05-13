import Link from "next/link";
import { BadgeCheck, HandCoins, Wrench } from "lucide-react";
import type { FooterLink, PromiseIconKey, SiteContent } from "@/lib/site-content";

const iconMap: Record<PromiseIconKey, typeof HandCoins> = {
  value: HandCoins,
  repair: Wrench,
  genuine: BadgeCheck,
};

export default function Footer({ content }: { content: SiteContent["footer"] }) {
  return (
    <footer className="bg-white">
      <div className="bg-[#004f79]">
        <div className="mx-auto grid max-w-[1440px] gap-y-6 px-4 py-5 text-white sm:px-6 lg:grid-cols-3 lg:px-[68px] lg:py-4">
          {content.promises.map(({ title, copy, icon }, index) => {
            const Icon = iconMap[icon];

            return (
              <div
                key={title}
                className={`flex items-center gap-4 ${
                  index < content.promises.length - 1 ? "lg:border-r lg:border-white/20" : ""
                } lg:justify-center`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white">
                  <Icon size={26} strokeWidth={1.9} />
                </div>
                <div>
                  <div className="font-heading text-[16px] uppercase leading-none">{title}</div>
                  <p className="mt-2 max-w-[280px] text-[13px] leading-[1.3] text-[#d8ebf4]">{copy}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[68px]">
        <div className="grid gap-10 py-9 lg:grid-cols-[1.15fr_0.7fr_0.8fr_0.9fr]">
          <div>
            <img src={content.logo} alt="Global Power" className="mb-8 h-[64px] w-[80px] object-contain" />
            <p className="max-w-[275px] text-[15px] leading-[1.45] text-[#2f2f2f]">{content.description}</p>
          </div>

          <FooterLinks title="Quick Links" links={content.quickLinks} />
          <FooterLinks title="Useful Links" links={content.usefulLinks} />
          <FooterLinks title="Policy and Terms" links={content.policyLinks} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#dde5ea] py-5">
          <div className="flex flex-col gap-2 text-[#0d517d]">
            <p className="text-[13px] text-[#4a4a4a]">{content.openingHoursLabel}</p>
            <span className="font-heading text-[16px] uppercase leading-none sm:text-[22px]">{content.openingHours}</span>
          </div>
          <div className="flex items-center gap-4">
            <img src={content.gemLogo} alt="GeM" className="h-8 max-w-22.5 object-contain" />
            <img src={content.indiamartLogo} alt="IndiaMART Member" className="h-8 max-w-22.5 object-contain" />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#dde5ea] py-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[14px] text-[#1d1d1d]">{content.copyright}</p>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-1 text-[14px] text-[#1d1d1d]">
              <span>{content.credits}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h3 className="font-heading text-[18px] uppercase leading-none text-[#0d517d]">{title}</h3>
      <ul className="mt-6 flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-[15px] text-[#1f1f1f] transition-colors hover:text-[#d83a29]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
