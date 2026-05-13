import type { MediaItem, ShowcasePanel } from "@/lib/site-content";

function Media({ item, alt = "", className }: { item: MediaItem; alt?: string; className: string }) {
  if (item.type === "video") {
    return (
      <video
        src={item.url}
        poster={item.poster}
        autoPlay
        muted
        loop
        playsInline
        className={className}
      />
    );
  }
  return <img src={item.url} alt={alt} className={className} />;
}

const FILL = "absolute inset-0 h-full w-full object-cover";

export default function ProductShowcase({ panels }: { panels: ShowcasePanel[] }) {
  const [p1, p2, p3] = panels;

  return (
    <section className="bg-white pb-9 lg:pb-10.5">
      <div className="mx-auto flex max-w-360 flex-col gap-4 px-4 sm:px-6 lg:px-17">

        {/* ── Panel 1: image/video left · blue card right ── */}
        {p1 && (
          <div className="grid overflow-hidden rounded-sm lg:h-84 lg:grid-cols-[0.97fr_1.28fr]">
            <div className="relative min-h-64 lg:min-h-0 lg:h-full">
              <Media item={p1.media} alt={p1.productName} className={FILL} />
            </div>

            <div className="flex min-h-64 flex-col justify-between bg-[#004f79] px-7 py-7 text-white lg:min-h-0 lg:h-full lg:px-8 lg:py-8">
              <div className="flex items-start justify-between gap-4">
                <h2 className="max-w-107.5 font-heading text-[18px] uppercase leading-[0.95] lg:text-[26px]">
                  {p1.heading.map((line, i) => (
                    <span key={i}>{line}{i < p1.heading.length - 1 && <br />}</span>
                  ))}
                </h2>
                {p1.badge && (
                  <img
                    src={p1.badge}
                    alt="Product badge"
                    className="h-auto w-20 shrink-0 object-contain sm:w-28 lg:w-44"
                  />
                )}
              </div>

              <div className="mt-4 flex flex-col gap-4 lg:items-end">
                {p1.description && (
                  <p className="max-w-96.25 text-[13px] leading-normal text-[#9dc3d7] lg:text-right">
                    {p1.description}
                  </p>
                )}
                <div className="inline-flex border-b border-white/80 pb-2 text-[14px] font-black uppercase tracking-[0.01em]">
                  {p1.productName}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Panel 2: full-width · overlay · text left · badge top-right ── */}
        {p2 && (
          <div className="relative min-h-64 overflow-hidden rounded-sm lg:min-h-84">
            <Media item={p2.media} alt={p2.productName} className={FILL} />
            <div className="absolute inset-0 bg-black/36" />

            <div className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white sm:left-7">
              <h2 className="font-heading text-[18px] uppercase leading-[0.95] lg:text-[32px]">
                {p2.heading.map((line, i) => (
                  <span key={i}>{line}{i < p2.heading.length - 1 && <br />}</span>
                ))}
              </h2>
            </div>

            {p2.badge && (
              <img
                src={p2.badge}
                alt="Product badge"
                className="absolute right-6 top-6 z-10 h-auto w-25 object-contain lg:right-8 lg:top-8 lg:w-28"
              />
            )}

            <div className="absolute bottom-4 right-4 z-10 max-w-[85%] text-right text-white sm:bottom-7 sm:right-7 sm:max-w-105 lg:bottom-9 lg:right-8">
              {p2.description && (
                <p className="hidden text-[12px] leading-normal text-white/90 sm:block sm:text-[15px]">{p2.description}</p>
              )}
              <div className="mt-3 inline-flex border-b border-white/80 pb-2 text-[13px] font-black uppercase tracking-[0.01em] sm:mt-6 sm:text-[17px]">
                {p2.productName}
              </div>
            </div>
          </div>
        )}

        {/* ── Panel 3: full-width · overlay · centered text ── */}
        {p3 && (
          <div className="relative min-h-64 overflow-hidden rounded-sm lg:min-h-84">
            <Media item={p3.media} alt={p3.productName} className={FILL} />
            <div className="absolute inset-0 bg-black/28" />

            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white">
              <h2 className="max-w-220 font-heading text-[18px] uppercase leading-[0.98] lg:text-[32px]">
                {p3.heading.map((line, i) => (
                  <span key={i}>{line}{i < p3.heading.length - 1 && <br />}</span>
                ))}
              </h2>
              <div className="mt-5 bg-[#ef4c34] px-4 py-3 text-[15px] font-black uppercase tracking-[0.01em] lg:px-5">
                {p3.productName}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
