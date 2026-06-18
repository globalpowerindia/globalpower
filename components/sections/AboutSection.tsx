import Image from "next/image";

export default function AboutSection({ image }: { image: string }) {
  return (
    <section className="bg-white py-[54px] lg:py-[64px]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.28fr] lg:px-[68px]">
        <div className="flex flex-col items-start justify-center lg:px-[16px]">
          <div className="max-w-[500px]">
            <h2 className="font-heading text-[18px] leading-[0.95] text-[#0d517d] uppercase lg:text-[32px]">
                Your Trusted Partner For Superior Tools
              </h2>
              <p className="mt-5 text-[15px] leading-[1.45] text-[#2f2f2f] lg:text-[18px]">
                <strong className="font-bold">Global Power India</strong>{" "}
                is a renowned and trusted name in the power tools and equipment manufacturing industry in South India.
                With over 30 years of dedicated service and industry expertise, Global Power India has established itself as a leader
                in providing high-quality tools and equipment solutions to its customers.
              </p>
          </div>
          <a
            href="/about"
            className="mt-7 inline-flex h-[46px] items-center gap-[10px] rounded-[4px] bg-[#e34a33] px-5 text-[13px] font-extrabold uppercase text-white transition-colors hover:bg-[#b52d1f] lg:h-[50px] lg:px-6"
          >
            {/* <img src={imgLocalMall} alt="" className="h-5 w-5 object-contain lg:h-6 lg:w-6" /> */}
            Read More About Us
          </a>
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-[28px] bg-[#e6e6e6] lg:min-h-[470px]">
          <Image
            src={image}
            alt="Professional using power tool"
            fill
            className="object-cover pointer-events-none"
            sizes="(max-width: 1024px) 100vw, 57vw"
          />
        </div>
      </div>
    </section>
  );
}
