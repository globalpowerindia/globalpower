export default function ProductHero({ image }: { image: string }) {
  return (
    <section className="relative w-full aspect-16/5 bg-blue-100">
      <img
        src={image}
        alt="Global Power Tools product range"
        className="w-full h-auto block pointer-events-none"
        fetchPriority="high"
      />
    </section>
  );
}
