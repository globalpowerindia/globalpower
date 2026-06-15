export default function BrandMarquee() {
  return (
    <section className="bg-[#f5f5f5] py-10" id="make-in-india">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-[100px]">
        <div className="bg-[#f5f5f5] rounded-lg flex flex-col lg:flex-row items-center gap-10 lg:gap-[60px] py-10">

          {/* Left – Gear lion image */}
          <div className="flex flex-col items-center justify-center shrink-0">
            <div className="relative" style={{ width: "706px", maxWidth: "100%", height: "358px" }}>
              <img
                src="https://www.figma.com/api/mcp/asset/a8c15640-a783-4a0a-b14e-7f6f8670ca71"
                alt="Make in India gear lion"
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-[42px] font-['Archivo_Black',sans-serif] leading-none uppercase tracking-widest text-center">
              <span className="text-[#d94703]">MAKE</span>
              {" "}
              <span className="text-[#cccccc]">IN</span>
              {" "}
              <span className="text-[#32b31b]">INDIA</span>
            </p>
          </div>

          {/* Right – Text */}
          <div className="flex flex-col gap-5 pl-0 lg:pl-[67px]">
            <h2 className="text-[#00466c] font-['Archivo_Black',sans-serif] text-[42px] leading-none uppercase">
              Engineering India&apos;s Industrial Future
            </h2>
            <p className="text-[#101010] text-[20px] leading-normal font-['Manrope',sans-serif] font-normal">
              At Global India Power Tools Company, the spirit of Make in India is deeply
              integrated into our manufacturing, innovation, and supply chain ecosystem.
              We are committed to building high-performance industrial products and power
              solutions that are designed, assembled, and supported in India with
              uncompromised quality standards.
            </p>
            <a
              href="/about"
              className="inline-flex items-center gap-2 bg-[#d83a29] hover:bg-[#b52d1f] text-white text-[18px] font-extrabold font-['Manrope',sans-serif] px-6 py-3 rounded transition-colors uppercase w-fit"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              READ MORE ABOUT US
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
