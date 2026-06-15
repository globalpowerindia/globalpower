const imgCallMade = "https://www.figma.com/api/mcp/asset/354ab122-86f4-416d-af98-8a70fea3de95";
const imgShieldTick = "https://www.figma.com/api/mcp/asset/44f6738e-3699-4c01-8129-9f90bfd41232";
const imgShieldTickDark = "https://www.figma.com/api/mcp/asset/9d216443-b842-4365-b77f-c2d58ea3ba8c";

const imgCard1 = "https://www.figma.com/api/mcp/asset/67cd6bf2-1b8c-44ed-a8e8-a6e56d11526a";
const imgCard2 = "https://www.figma.com/api/mcp/asset/6fbf716d-b242-49fe-afca-ffc5cd60152f";
const imgCard3 = "https://www.figma.com/api/mcp/asset/3fe17bfa-5c76-4a6e-81af-1bf1e918aab0";

const tiers = [
  {
    image: imgCard1,
    title: "Tools for everyday performance",
    desc: "Reliable and efficient tools designed for core applications. Perfect for routine tasks with consistent performance and durability.",
    warranty: "8 Months Warranty",
    shieldIcon: imgShieldTick,
    warrantyBg: "transparent",
  },
  {
    image: imgCard2,
    title: "Tools built for demanding jobs",
    desc: "Engineered for professionals who need power, precision, and long-lasting performance in tough working conditions.",
    warranty: "8 Months Warranty",
    shieldIcon: imgShieldTick,
    warrantyBg: "transparent",
  },
  {
    image: imgCard3,
    title: "Maximum power for extreme applications",
    desc: "Heavy-duty tools crafted for industrial environments where performance, strength, and reliability are critical.",
    warranty: "12 Months Warranty",
    shieldIcon: imgShieldTickDark,
    warrantyBg: "#00314c",
  },
];

export default function ProductTiers() {
  return (
    <section className="bg-white px-[100px] pt-[60px] pb-[40px] flex flex-col gap-[50px]">
      <h2 className="text-[#00466c] font-['Archivo_Black',sans-serif] text-[42px] leading-none uppercase w-full">
        The Right Choice, Every Time
      </h2>

      <div className="flex gap-2 items-stretch w-full">
        {tiers.map((tier, i) => (
          <div key={i} className="flex flex-1 min-w-0 items-stretch">
            {/* Photo */}
            <div className="relative flex-1 min-w-0 rounded-bl-[4px] rounded-tl-[4px] overflow-hidden" style={{ minHeight: "334px" }}>
              <img
                src={tier.image}
                alt={tier.title}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                loading="lazy"
              />
            </div>

            {/* Red panel */}
            <div
              className="bg-[#d83a29] flex flex-col items-start justify-between p-6 rounded-br-[4px] rounded-tr-[4px] shrink-0"
              style={{ width: "275px" }}
            >
              <div className="flex flex-col gap-4 flex-1">
                <p className="text-white font-['Archivo_Black',sans-serif] text-[18px] leading-none uppercase">
                  {tier.title}
                </p>
                <p className="text-[#faebea] font-['Manrope',sans-serif] font-normal text-[14px] leading-normal">
                  {tier.desc}
                </p>
                <div
                  className="flex items-center justify-center gap-[10px] py-3"
                  style={tier.warrantyBg !== "transparent" ? { background: tier.warrantyBg } : {}}
                >
                  <img src={tier.shieldIcon} alt="" className="w-6 h-6 object-contain shrink-0" loading="lazy" />
                  <span className="text-[#e6edf0] font-['Manrope',sans-serif] font-bold text-[14px] whitespace-nowrap">
                    {tier.warranty}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 border-b border-white/50 py-1 w-full">
                <span className="text-white font-['Manrope',sans-serif] font-bold text-[14px] whitespace-nowrap">
                  Explore Range
                </span>
                <img src={imgCallMade} alt="" className="w-4 h-4 object-contain shrink-0" loading="lazy" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
