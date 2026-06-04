export default function StatsBar({ metrics }: { metrics: string[] }) {
  return (
    <section className="border-b border-blue-100 bg-white">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <div className="flex flex-col items-stretch justify-center divide-y divide-blue-100 text-center sm:flex-row sm:divide-x sm:divide-y-0">
          {(metrics ?? []).map((metric) => (
            <div
              key={metric}
              className="flex-1 px-4 py-4 font-heading text-[15px] uppercase text-blue-500"
            >
              {metric}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
