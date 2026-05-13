export default function SupportHero({ image }: { image: string }) {
  return (
    <section className="relative w-full overflow-hidden">
      <img
        src={image}
        alt="Customer Support"
        className="w-full object-cover object-center aspect-video sm:aspect-16/7 lg:aspect-16/5"
      />
    </section>
  );
}
