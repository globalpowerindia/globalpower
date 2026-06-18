import Image from "next/image";
import type { MediaItem, ShowcasePanel } from "@/lib/site-content";

const isGif = (url: string) => /\.gif(\?|$)/i.test(url);
const gifSrc = (url: string) => isGif(url) ? `/api/gif?url=${encodeURIComponent(url)}` : url;

function Media({ item, alt = "", className, sizes }: { item: MediaItem; alt?: string; className: string; sizes?: string }) {
  if (item.type === "video") {
    return (
      <video
        src={item.url}
        poster={item.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className={className}
      />
    );
  }
  return <Image src={gifSrc(item.url)} alt={alt} fill className={className} sizes={sizes ?? "(max-width: 1024px) 100vw, 57vw"} unoptimized={isGif(item.url)} />;
}

const FILL = "absolute inset-0 h-full w-full object-cover";

type WrapProps = { link?: string; className: string; children: React.ReactNode };
function Wrap({ link, className, children }: WrapProps) {
  return link
    ? <a href={link} className={className}>{children}</a>
    : <div className={className}>{children}</div>;
}

function PanelA({ p }: { p: ShowcasePanel }) {
  return (
    <Wrap link={p.link} className="grid overflow-hidden rounded-sm lg:h-84 lg:grid-cols-[0.97fr_1.28fr]">
      <div className="relative min-h-64 lg:min-h-0 lg:h-full">
        <Media item={p.media} alt={p.productName} className={FILL} />
      </div>

      <div className="flex min-h-64 flex-col justify-between bg-[#004f79] px-7 py-7 text-white lg:min-h-0 lg:h-full lg:px-8 lg:py-8">
        <div className="flex items-start justify-between gap-4">
          <h2 className="max-w-107.5 font-heading text-[18px] uppercase leading-[0.95] lg:text-[26px]">
            {(p.heading ?? []).map((line, i) => (
              <span key={i}>{line}{i < (p.heading ?? []).length - 1 && <br />}</span>
            ))}
          </h2>
          {p.badge && (
            <Image
              src={gifSrc(p.badge)}
              alt="Product badge"
              width={176}
              height={176}
              className="h-auto w-20 shrink-0 object-contain sm:w-28 lg:w-44"
              unoptimized={isGif(p.badge)}
            />
          )}
        </div>

        <div className="mt-4 flex flex-col gap-4 lg:items-end lg:text-right">
          {p.description && (
            <p className="max-w-96.25 wrap-break-word text-[13px] leading-normal text-[#9dc3d7]">
              {p.description}
            </p>
          )}
          <div className="inline-flex border-b border-white/80 pb-2 text-[14px] font-black uppercase tracking-[0.01em]">
            {p.productName}
          </div>
        </div>
      </div>
    </Wrap>
  );
}

function PanelB({ p }: { p: ShowcasePanel }) {
  return (
    <Wrap link={p.link} className="relative min-h-64 overflow-hidden rounded-sm lg:min-h-84">
      <Media item={p.media} alt={p.productName} className={FILL} />
      <div className="absolute inset-0 bg-black/36" />

      <div className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white sm:left-7">
        <h2 className="font-heading text-[18px] uppercase leading-[0.95] lg:text-[32px]">
          {(p.heading ?? []).map((line, i) => (
            <span key={i}>{line}{i < (p.heading ?? []).length - 1 && <br />}</span>
          ))}
        </h2>
      </div>

      {p.badge && (
        <Image
          src={p.badge}
          alt="Product badge"
          width={112}
          height={112}
          className="absolute right-6 top-6 z-10 h-auto w-25 object-contain lg:right-8 lg:top-8 lg:w-28"
        />
      )}

      <div className="absolute bottom-4 right-4 z-10 max-w-[85%] text-right text-white sm:bottom-7 sm:right-7 sm:max-w-105 lg:bottom-9 lg:right-8">
        {p.description && (
          <p className="hidden text-[12px] leading-normal text-white/90 sm:block sm:text-[15px]">{p.description}</p>
        )}
        <div className="mt-3 inline-flex border-b border-white/80 pb-2 text-[13px] font-black uppercase tracking-[0.01em] sm:mt-6 sm:text-[17px]">
          {p.productName}
        </div>
      </div>
    </Wrap>
  );
}

function PanelC({ p }: { p: ShowcasePanel }) {
  return (
    <Wrap link={p.link} className="relative min-h-64 overflow-hidden rounded-sm lg:min-h-84">
      <Media item={p.media} alt={p.productName} className={FILL} />
      <div className="absolute inset-0 bg-black/28" />

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center text-white">
        <h2 className="max-w-220 font-heading text-[18px] uppercase leading-[0.98] lg:text-[32px]">
          {(p.heading ?? []).map((line, i) => (
            <span key={i}>{line}{i < (p.heading ?? []).length - 1 && <br />}</span>
          ))}
        </h2>
        {p.description && (
          <p className="mt-3 max-w-xl text-[13px] leading-normal text-white/80 lg:text-[15px]">
            {p.description}
          </p>
        )}
        <div className="mt-5 bg-[#ef4c34] px-4 py-3 text-[15px] font-black uppercase tracking-[0.01em] lg:px-5">
          {p.productName}
        </div>
      </div>
    </Wrap>
  );
}

const PANEL_LAYOUTS = [PanelA, PanelB, PanelC];

export default function ProductShowcase({ panels }: { panels: ShowcasePanel[] }) {
  return (
    <section className="bg-white pb-9 lg:pb-10.5">
      <div className="mx-auto flex max-w-360 flex-col gap-4 px-4 sm:px-6 lg:px-17">
        {panels.map((panel, i) => {
          const Panel = PANEL_LAYOUTS[i % 3];
          return <Panel key={i} p={panel} />;
        })}
      </div>
    </section>
  );
}
