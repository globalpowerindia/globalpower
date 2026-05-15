"use client";

import { useState } from "react";
import Link from "next/link";
import type { FooterLink } from "@/lib/site-content";

export default function FooterLinksAccordion({ title, links }: { title: string; links: FooterLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#dde5ea] lg:border-none">
      {/* Mobile: tappable header row */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 lg:hidden"
      >
        <span className="font-heading text-[13px] uppercase leading-none text-[#0d517d]">{title}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-[#0d517d] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Desktop: static title */}
      <h3 className="hidden font-heading text-[15px] uppercase leading-none text-[#0d517d] lg:block">{title}</h3>

      {/* Links — collapse on mobile, always visible on desktop */}
      <ul
        className={`flex flex-col gap-2 overflow-hidden transition-all duration-200 lg:mt-5 lg:max-h-none lg:pb-0 ${
          open ? "max-h-96 pb-4" : "max-h-0 lg:max-h-none"
        }`}
      >
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[13px] font-semibold text-[#1f1f1f] transition-colors hover:text-[#d83a29]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
