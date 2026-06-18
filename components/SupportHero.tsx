import Image from "next/image";

export default function SupportHero({ image }: { image: string }) {
  return (
    <section className="relative w-full aspect-16/5 bg-blue-100">
      <Image
        src={image}
        alt="Customer Support"
        fill
        className="object-cover pointer-events-none"
        priority
        sizes="100vw"
      />
    </section>
  );
}
