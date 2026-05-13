export default function ProductHero({ image }: { image: string }) {
  return (
    <section className="relative w-full">
      <img
        src={image}
        alt="Global Power Tools product range"
        className="w-full object-cover object-center aspect-video sm:aspect-16/7 lg:aspect-16/5"
      />
    </section>
  );
}
