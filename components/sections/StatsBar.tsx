export default function StatsBar({ metrics }: { metrics: string[] }) {
  return (
    <section className="border-b border-[#e6edf0] bg-white">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-[68px]">
        <div className="flex flex-col items-stretch justify-center divide-y divide-[#edf1f4] text-center sm:flex-row sm:divide-x sm:divide-y-0">
          {metrics.map((metric) => (
            <div
              key={metric}
              className="flex-1 px-4 py-4 text-[15px] font-black uppercase tracking-[0.01em] text-[#0d517d]"
            >
              {metric}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
