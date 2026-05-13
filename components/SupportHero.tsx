export default function SupportHero({ image }: { image: string }) {
  return (
    <section className="relative w-full overflow-hidden">
      <img
        src={image}
        alt="Customer Support"
        className="w-full h-auto block pointer-events-none"
      />
    </section>
  );
}
