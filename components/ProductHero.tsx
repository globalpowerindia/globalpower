export default function ProductHero({ image }: { image: string }) {
  return (
    <section className="relative w-full">
      <img
        src={image}
        alt="Global Power Tools product range"
        className="w-full h-auto block pointer-events-none"
      />
    </section>
  );
}
