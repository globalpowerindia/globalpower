export default function SupportHero({ image }: { image: string }) {
  return (
    <section className="relative w-full aspect-16/5 bg-blue-100">
      <img
        src={image}
        alt="Customer Support"
        className="w-full h-auto block pointer-events-none"
        fetchPriority="high"
      />
    </section>
  );
}
