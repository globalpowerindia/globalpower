import Link from "next/link";
import Image from "next/image";
import type { FooterLink, PromiseIconKey, SiteContent } from "@/lib/site-content";

const iconMap: Record<PromiseIconKey, string> = {
  value: "/award.svg",
  repair: "/tools.svg",
  genuine: "/approval_delegation.svg",
};

export default function Footer({ content }: { content: SiteContent["footer"] }) {
  return (
    <footer className="bg-white">
      <div className="bg-[#044162]">
        <div className="mx-auto grid max-w-[1440px] gap-y-6 px-4 py-5 text-white sm:px-6 lg:grid-cols-3 lg:px-[68px] lg:py-4">
          {content.promises.map(({ title, copy, icon }, index) => {
            return (
              <div
                key={title}
                className={`flex items-center gap-4 ${
                  index < content.promises.length - 1 ? "lg:border-r lg:border-white/20" : ""
                } lg:justify-center`}
              >
                {/* <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15"> */}
                  <Image src={iconMap[icon]} alt={title} width={50} height={50} />
                {/* </div> */}
                <div className="flex flex-col items-center">
                  <div className="font-heading text-[14px] uppercase leading-none">{title}</div>
                  <p className="mt-1.5 max-w-[180px] text-[12px] leading-[1.3] text-[#d8ebf4] text-center">{copy}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[68px]">
        <div className="grid gap-10 py-9 lg:grid-cols-[1.15fr_0.7fr_0.8fr_0.9fr]">
          <div className=" flex flex-col justify-between">
            <img src={content.logo} alt="Global Power" className="mb-6 h-14 w-18 object-contain" />
            <p className="max-w-[275px] text-[13px] leading-[1.45] text-[#2f2f2f]">{content.description}</p>
          </div>

          <FooterLinks title="Quick Links" links={content.quickLinks} />
          <FooterLinks title="Useful Links" links={content.usefulLinks} />
          <FooterLinks title="Policy and Terms" links={content.policyLinks} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#dde5ea] py-5">
          <div className="flex flex-col gap-2 text-[#0d517d]">
            <p className="text-[12px] text-[#4a4a4a]">{content.openingHoursLabel}</p>
            <div className="flex flex-col gap-0.5">
              {(Array.isArray(content.openingHours) ? content.openingHours : [content.openingHours]).filter(Boolean).map((line, i) => (
                <span key={i} className="font-heading text-[14px] uppercase leading-none">{line}</span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-10">
            <img src={content.gemLogo} alt="GeM" className="h-14 max-w-24 object-contain" />
            <img src={content.indiamartLogo} alt="IndiaMART Member" className="h-14 max-w-24 object-contain" />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#dde5ea] py-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[12px] text-[#1d1d1d]">{content.copyright}</p>
          <div className="flex items-center gap-8">
            <a
              href="https://web.mantrainfotechs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] text-[#1d1d1d] transition-colors hover:text-red-500"
            >
              {content.credits.split("mits")[0]}<span className="text-red-500 font-extrabold">mits</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <h3 className="font-heading text-[15px] uppercase leading-none text-[#0d517d]">{title}</h3>
      <ul className="mt-5 flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-[13px] font-semibold text-[#1f1f1f] transition-colors hover:text-[#d83a29]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
