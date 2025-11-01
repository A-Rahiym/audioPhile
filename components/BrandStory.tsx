import Image from "next/image";

export function BrandStory() {
  return (
    <section className="bg-white text-black grid grid-cols-1 md:grid-cols-2 gap-12 items-center my-24 ">
      <div className="order-2 md:order-1">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          BRINGING YOU THE <span className="text-orange-600">BEST</span> AUDIO GEAR
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Located at the heart of New York City, Audiophile is the premier store for high end headphones,
          earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms 
          available for you to browse and experience a wide range of our products. Stop by our store to meet 
          some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.
        </p>
      </div>

      <div className="order-1 md:order-2">
        <Image src="/images/home/desktop/image-best-gear.jpg" alt="Best Gear" width={800} height={600} className="rounded-lg object-cover"/>
      </div>
    </section>
  );
}
