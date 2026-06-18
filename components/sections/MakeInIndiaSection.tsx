import Image from "next/image";

export default function MakeInIndiaSection({ lionImage }: { lionImage: string }) {
  return (
    <section className="bg-white pb-[26px] lg:pb-[38px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[68px]">
        <div className="grid items-center gap-8 rounded-[8px] bg-[#f5f5f5] px-6 py-8 lg:grid-cols-[1.14fr_1fr] lg:px-10 lg:py-10">
          <div className="flex flex-col items-center shrink-0">
            <div className="relative h-[210px] w-full max-w-[560px] overflow-hidden lg:h-[290px]">
            <Image
              src={lionImage}
              alt="Make In India mechanical lion"
              width={560}
              height={381}
              className="absolute max-w-none pointer-events-none object-contain"
              style={{ height: "131.56%", left: "-0.04%", top: "-13.13%", width: "100.07%" }}
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
          <p className="mt-1 text-center font-heading text-[22px] leading-none uppercase lg:text-[42px]">
            <span style={{ color: "#d94703" }}>MAKE</span>
            {" "}
            <span style={{ color: "#cccccc" }}>IN</span>
            {" "}
            <span style={{ color: "#32b31b" }}>INDIA</span>
          </p>
        </div>

          <div className="flex flex-col items-start justify-center lg:max-w-[520px]">
            <div className="flex flex-col gap-[18px] items-start">
              <h2 className="font-heading text-[22px] uppercase leading-[0.95] text-[#0d517d] lg:text-[32px]">
              Engineering India&apos;s Industrial Future
            </h2>
              <p className="text-[15px] leading-[1.45] text-[#2f2f2f] lg:text-[18px]">
              At Global Power India Tools Company, the spirit of Make in India is deeply integrated into our
              manufacturing, innovation, and supply chain ecosystem. We are committed to building high-performance
              industrial products and power solutions that are designed, assembled, and supported in India with
              uncompromised quality standards.
            </p>
          </div>
          <a
            href="/make-in-india"
            className="mt-7 inline-flex h-[46px] items-center gap-[10px] rounded-[4px] bg-[#e34a33] px-5 text-[13px] font-extrabold uppercase text-white transition-colors hover:bg-[#b52d1f] lg:h-[50px] lg:px-6"
          >
            {/* <img src={mallIcon} alt="" className="h-5 w-5 object-contain lg:h-6 lg:w-6" /> */}
            Read More About Us
          </a>
        </div>
      </div>
      </div>
    </section>
  );
}
