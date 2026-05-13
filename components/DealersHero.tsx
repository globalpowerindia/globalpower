export default function DealersHero({ image }: { image: string }) {
  return (
    <section className="relative flex w-full items-start">
      <img src={image} alt="Dealers Connect" className="w-full h-auto block pointer-events-none" />
    </section>
  );
}
