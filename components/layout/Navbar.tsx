"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
  LinkedinIcon,
} from "@/components/ui/SocialIcons";

const socialLinks = [
  { label: "Facebook", icon: FacebookIcon, href: "https://www.facebook.com/globalpowertools" },
  { label: "Instagram", icon: InstagramIcon, href: "https://www.instagram.com/_global_power_tools_" },
  { label: "X", icon: TwitterIcon, href: "#" },
  { label: "YouTube", icon: YoutubeIcon, href: "https://www.youtube.com/@globalpower777" },
  { label: "LinkedIn", icon: LinkedinIcon, href: "https://www.linkedin.com/in/andrews-pious-066669290" },
];

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about" },
  { label: "PRODUCTS", href: "/products" },
  { label: "DEALERS CONNECT", href: "/dealers-connect" },
  { label: "CUSTOMER SUPPORT", href: "/contact" },
  { label: "MAKE IN INDIA", href: "/make-in-india" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:h-[88px] lg:px-[68px]">
        <Link href="/" className="flex items-center shrink-0" style={{ perspective: "600px" }}>
          <div className="relative h-15 w-22 lg:h-16 lg:w-25 animate-flip3d">
            <Image
              src="/globalpowerlogo.png"
              alt="Global Power Logo"
              fill
              className="object-contain"
              style={{ backfaceVisibility: "hidden" }}
              sizes="100px"
              priority
            />
            <Image
              src="/globalpowerlogo.png"
              alt=""
              fill
              className="object-contain"
              style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              sizes="100px"
              priority
            />
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-0 flex-1 justify-end">
          <nav className="flex items-center">
            {navLinks.map((link, i) => (
              <Link
                key={link.href + i}
                href={link.href}
                className={`px-3.5 py-2 text-[13px] font-bold tracking-[0.02em] transition-colors whitespace-nowrap font-manrope
                  ${pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href))
                    ? "text-[#d83a29]"
                    : "text-black hover:text-[#d83a29]"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="ml-6 inline-flex items-center gap-2 rounded-[3px] bg-[#e34a33] px-5 py-3 text-[13px] font-extrabold whitespace-nowrap uppercase text-white transition-colors hover:bg-[#b52d1f] font-manrope"
          >
            <ShoppingBag size={16} />
            VISIT STORE
          </Link>
        </div>

        <button className="lg:hidden p-2 text-[#00466c]" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 shadow-lg">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="block py-3 text-[14px] font-bold text-[#00466c] hover:text-[#d83a29] border-b border-gray-100 last:border-0"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 flex items-center justify-center gap-2 bg-[#d83a29] text-white text-[13px] font-bold px-5 py-3 rounded uppercase"
            onClick={() => setOpen(false)}
          >
            <ShoppingBag size={15} /> VISIT STORE
          </Link>

          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-dark-300">Follow Us</p>
            <div className="flex items-center gap-5">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 transition-colors hover:text-red-500"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
