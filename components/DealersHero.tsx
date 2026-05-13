export default function DealersHero({ image }: { image: string }) {
  return (
    <section className="relative flex w-full items-start">
      <img src={image} alt="Dealers Connect" className="h-full w-full object-contain object-center" />
    </section>
  );
}
