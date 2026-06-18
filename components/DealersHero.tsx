import Image from "next/image";

export default function DealersHero({ image }: { image: string }) {
  return (
    <section className="relative w-full aspect-16/5 bg-blue-100">
      <Image
        src={image}
        alt="Dealers Connect"
        fill
        className="object-cover pointer-events-none"
        priority
        sizes="100vw"
      />
    </section>
  );
}
