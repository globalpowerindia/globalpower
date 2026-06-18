import Image from "next/image";

export default function ClientsSection({ logos }: { logos: string[] }) {
  const clientLogos = logos;
  return (
    <section className="bg-[#f5f5f5] py-[56px] lg:py-[72px]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-8 px-4 sm:px-6 lg:px-[68px]">
        <h2 className="w-full text-center font-heading text-[18px] leading-none text-[#0d517d] uppercase lg:text-[32px]">
          Our Valuable Clients
        </h2>

        <div className="-mx-4 w-[calc(100%+32px)] overflow-hidden sm:-mx-6 sm:w-[calc(100%+48px)] lg:-mx-[68px] lg:w-[calc(100%+136px)]">
          <div className="flex w-max animate-marquee" style={{ gap: "8px", animationDuration: `${logos.length * 2}s` }}>
          {[...clientLogos, ...clientLogos].map((src, i) => (
            <div
              key={i}
              className="flex h-[136px] w-[160px] shrink-0 items-center justify-center rounded-[16px] border border-[#ebebeb] bg-white p-[12px] sm:h-[150px] sm:w-[180px]"
            >
              <Image
                src={src}
                alt={`Client logo ${(i % clientLogos.length) + 1}`}
                width={160}
                height={108}
                className="max-h-[94px] max-w-full object-contain sm:max-h-[108px]"
              />
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
