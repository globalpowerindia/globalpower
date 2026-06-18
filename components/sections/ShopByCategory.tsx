import Image from "next/image";

const imgOverlay = "https://www.figma.com/api/mcp/asset/8d5e1deb-6fda-4d33-9c0f-6209e0c5a92f";
const imgArrow = "https://www.figma.com/api/mcp/asset/3adb28a8-0542-4bda-b8e2-c4bcd64fa1e9";

const cards = [
  {
    label: "Cordless Drills",
    image: "https://www.figma.com/api/mcp/asset/3b763420-dea3-46c8-a82d-fc82bb591e9a",
    fit: "object-cover",
  },
  {
    label: "Agricultural",
    image: "https://www.figma.com/api/mcp/asset/151b1ace-646c-4527-ba0d-05f0d43b0117",
    fit: "object-cover",
  },
  {
    label: "Pressure Wash",
    image: "https://www.figma.com/api/mcp/asset/d1845b7d-8497-4c37-82df-36aa84de657d",
    fit: "object-bottom",
  },
  {
    label: "Air Compressor",
    image: "https://www.figma.com/api/mcp/asset/d7853cce-c613-491a-91fa-7d3211af5fcd",
    fit: "object-cover",
  },
  {
    label: "Power Tools",
    image: "https://www.figma.com/api/mcp/asset/e0f6d07a-0d70-466d-bd45-3e38364d85cd",
    fit: "object-bottom",
  },
];

export default function ShopByCategory() {
  const allCards = [...cards, ...cards];

  return (
    <section className="bg-white px-[100px] py-[40px] flex flex-col gap-[50px]">
      <h2 className="text-[#00466c] font-heading text-[42px] leading-none uppercase w-full whitespace-nowrap">
        Shop By Category
      </h2>

      <div className="overflow-hidden" style={{ marginLeft: "-100px", marginRight: "-100px" }}>
        <div className="flex animate-marquee" style={{ gap: "16px" }}>
          {allCards.map((card, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-[8px] shrink-0 cursor-pointer"
              style={{ width: "405px", height: "500px" }}
            >
              {/* Photo */}
              <Image
                src={card.image}
                alt={card.label}
                fill
                className={`${card.fit} pointer-events-none rounded-[8px]`}
                sizes="405px"
              />
              {/* Gradient overlay at bottom */}
              <Image
                src={imgOverlay}
                alt=""
                width={405}
                height={147}
                className="absolute w-full pointer-events-none"
                style={{ bottom: 0, left: 0 }}
              />
              {/* Angled label */}
              <div
                className="absolute flex items-center gap-[11px]"
                style={{
                  bottom: "100px",
                  left: "50%",
                  transform: "translateX(-50%) rotate(-10.11deg)",
                  transformOrigin: "center center",
                  whiteSpace: "nowrap",
                }}
              >
                <span className="text-white font-dm-sans font-semibold text-[20px] leading-[24px]">
                  {card.label}
                </span>
                <Image src={imgArrow} alt="" width={20} height={20} className="w-5 h-5 object-contain shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
