"use client";
import type { CategoryCard } from "@/lib/site-content";

export default function TopCategories({ categories }: { categories: CategoryCard[] }) {
  return (
    <section className="bg-blue-500 px-4 py-10 sm:px-6 lg:px-25 lg:py-15 flex flex-col gap-8 lg:gap-12.5">
      {/* Heading */}
      <h2 className="font-['Archivo_Black',sans-serif] text-white text-[22px] lg:text-[32px] leading-none uppercase">
        Top Categories
      </h2>

      {/* Scrollable cards row */}
      <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-25 lg:px-25">
        <div className="flex gap-7 w-max">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="relative bg-white rounded-2xl flex flex-col gap-4 items-start pt-7 pb-5 px-5 w-82.5 shrink-0 group cursor-pointer"
            >
              {/* Best Seller ribbon */}
              <div
                className="absolute z-10 flex flex-col"
                style={{ left: "-17px", top: "13px" }}
              >
                <div className="bg-[#d83a29] flex items-center justify-center px-2 py-0.5">
                  <span className="font-['Manrope',sans-serif] font-semibold text-white text-[14px] leading-none whitespace-nowrap">
                    Best Seller
                  </span>
                </div>
                {/* Fold triangle — CSS border trick, darker red simulating the ribbon fold */}
                <div style={{ width: 0, height: 0, borderRight: "17px solid #8B1A0E", borderBottom: "9.5px solid transparent" }} />
              </div>

              {/* Product image */}
              <div className="relative h-47.75 w-full shrink-0">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-contain pointer-events-none group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-blue-100 shrink-0" />

              {/* Text + button */}
              <div className="flex flex-col gap-4 items-center text-center w-full">
                <p className="font-['Archivo_Black',sans-serif] text-blue-500 text-[18px] leading-none uppercase w-full">
                  {cat.name}
                </p>
                <p className="font-['Manrope',sans-serif] font-medium text-dark-400 text-[14px] leading-normal w-full">
                  {cat.desc}
                </p>
              </div>

              {/* Button */}
              <button className="w-full h-12.5 bg-blue-100 border border-blue-400 rounded-lg flex items-center justify-center px-8 font-['Manrope',sans-serif] font-bold text-blue-400 text-[16px] leading-none whitespace-nowrap hover:bg-blue-400 hover:text-white transition-colors duration-300 shrink-0">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
