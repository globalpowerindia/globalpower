"use client";

import { usePathname } from "next/navigation";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";

const links = [
  { label: "Facebook", icon: FacebookIcon, href: "https://www.facebook.com/globalpowertools" },
  { label: "Instagram", icon: InstagramIcon, href: "https://www.instagram.com/_global_power_tools_" },
  { label: "X", icon: TwitterIcon, href: "#" },
  { label: "YouTube", icon: YoutubeIcon, href: "https://www.youtube.com/@globalpower777" },
  { label: "LinkedIn", icon: LinkedinIcon, href: "https://www.linkedin.com/in/andrews-pious-066669290" },
];

export default function SocialSidebar() {
  const pathname = usePathname();
  if (pathname.startsWith("/studio")) return null;
  return (
    <div className="fixed right-0 top-1/3 z-50 hidden lg:flex">
      <div className="flex flex-col items-center gap-5 rounded-bl-[20px] rounded-tl-[20px] bg-white px-3 py-5 shadow-[-5px_0_6px_rgba(0,0,0,0.2)]">
        {links.map(({ label, icon: Icon, href }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#101010] transition-transform duration-200 hover:scale-110 hover:text-[#d83a29]"
          >
            <Icon size={22} />
          </a>
        ))}
      </div>
    </div>
  );
}
