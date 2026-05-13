import Image from "next/image";
import type { ContactKind, ContactMethod } from "@/lib/site-content";

const iconMap: Record<ContactKind, string> = {
  phone: "/headphone.svg",
  whatsapp: "/whatsapp.svg",
  email: "/circum_mail.svg",
  map: "/shop.svg",
};

export default function ContactCenter({ contacts }: { contacts: ContactMethod[] }) {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <h2 className="pb-6 font-heading text-[18px] uppercase leading-none text-blue-500 lg:text-[32px]">
          Our Contact Center
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-full border-[1.5px] border-red-500 flex items-center justify-center shrink-0">
                <Image src={iconMap[contact.kind]} alt={contact.label} width={26} height={26} />
              </div>
              <div>
                <p className="text-[13px] font-medium text-dark-300">{contact.label}</p>
                <p className="text-[14px] font-semibold leading-snug text-dark-500">{contact.value}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
