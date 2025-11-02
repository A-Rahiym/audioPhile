// app/page.tsx
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CategoryCard } from "@/components/CategoryCard";
import { categories } from "@/data/product";
import Link from "next/link";
export default function Home() {
  return (
    <div className="bg-white text-black min-h-screen">
      {/* ==== HERO SECTION ==== */}
      <section className="relative bg-black text-white overflow-hidden h-[600px] md:h-[729px]">
        <Image
          src="/images/home/desktop/image-hero.jpg"
          alt="XX99 Mark II Headphones"
          fill
          className="object-cover opacity-60 md:opacity-100"
          priority
        />
        <div className="absolute inset-0 bg-black/60 md:bg-black/40"></div>

        <div className="relative max-w-6xl mx-auto px-6 h-full flex flex-col md:flex-row items-center md:items-center justify-center md:justify-start">
          <div className="max-w-md space-y-6 text-center md:text-left z-10">
            <span className="text-sm tracking-[0.4em] text-white/70 uppercase">
              New Product
            </span>

            <h1 className="text-4xl md:text-6xl font-bold leading-[1.1] uppercase">
              XX99 Mark II <br /> Headphones
            </h1>

            <p className="text-white/70 text-sm md:text-base leading-relaxed">
              Experience natural, lifelike audio and exceptional build quality
              made for the passionate music enthusiast.
            </p>

            <Button
              href="/headphones/xx99-mark-ii"
              className="bg-[#D87D4A] hover:bg-[#FBAF85] text-white uppercase tracking-wider px-10 py-4 font-semibold transition-all"
            >
              See Product
            </Button>
          </div>
        </div>
      </section>

      {/* ==== CATEGORY CARDS ==== */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid gap-8 md:grid-cols-3">
        {categories.map((cat) => (
          <CategoryCard
            key={cat.name}
            imageSrc={cat.img}
            title={cat.name}
            link={cat.href}
          />
        ))}
      </section>
      {/* ==== ZX7 Banner ==== */}
      <section className="max-w-6xl mx-auto px-6 py-20">
  <div className="relative flex flex-col md:flex-row items-center rounded-lg bg-[#D87D4A] overflow-hidden px-10 md:px-20 py-16 md:py-24 text-white">

    {/* Decorative Circles */}
    {/* <img
      src="/images/pattern-circles.svg"
      alt=""
      className="absolute -left-32 md:-left-16 top-1/2 -translate-y-1/2 w-[550px] opacity-30 pointer-events-none"
    /> */}

    {/* Speaker Image */}
    <div className="relative z-10 flex space-x-3 justify-center md:w-1/2 mb-10 md:mb-0">
      <Image
        src="/products/speakers/image-speaker-zx9.png"
        alt="ZX9 Speaker"
        width={350}
        height={350}
        className="object-contain"
      />
    </div>

    {/* Text Content */}
    <div className="relative z-10 md:w-1/2 text-center md:text-left">
      <h2 className="text-4xl md:text-6xl font-bold uppercase leading-tight mb-6">
        ZX9 <br /> Speaker
      </h2>

      <p className="text-white/90 mb-8 max-w-sm mx-auto md:mx-0">
        Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.
      </p>
      <Button href="/speakers/zx9" className="bg-black hover:bg-gray-800 transition-colors text-white uppercase tracking-wide px-8 py-4 inline-block font-semibold" >
        See Product
      </Button>
    </div>
  </div>
</section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="relative rounded-lg overflow-hidden h-[300px] md:h-[350px]">
          <Image
            src="/images/home/desktop/image-speaker-zx7.jpg"
            alt="ZX7 Speaker"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#F1F1F1]/80" />
          <div className="relative h-full flex items-center pl-10 md:pl-16">
            <div className="text-black">
              <h2 className="text-3xl md:text-4xl font-bold uppercase mb-6">
                ZX7 Speaker
              </h2>
              <Button
                href="/speakers/zx7"
                className="border border-black hover:bg-black hover:text-white font-semibold uppercase tracking-wider px-8 py-3 transition-colors"
              >
                See Product
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ==== YX1 ==== */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Image
            src="/images/home/desktop/image-earphones-yx1.jpg"
            alt="YX1 Earphones"
            width={800}
            height={600}
            className="rounded-lg object-cover w-full h-full"
          />

          <div className="bg-gray-200 p-12 rounded-lg">
            <h2 className="text-4xl font-bold mb-4 text-black">
              YX1 EARPHONES
            </h2>

            <Button
              href="/earphones/yx1"
              className="border-2 border-black hover:bg-black hover:text-white font-bold uppercase tracking-wider px-8 py-3 transition-colors"
            >
              See Product
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
