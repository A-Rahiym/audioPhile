import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface ProductCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  slug: string; // <-- ✅ ADD THIS
  imagePosition?: "left" | "right";
  isNew?: boolean;
}

export function ProductCard({
  imageSrc,
  imageAlt,
  title,
  description,
  slug, // <-- ✅ USE IT HERE
  imagePosition = "left",
  isNew = false,
}: ProductCardProps) {
  return (
    <section
      className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32 ${
        imagePosition === "right" ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className={imagePosition === "right" ? "md:order-2" : ""}>
        <div className="bg-gray-100 rounded-lg flex items-center justify-center">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={500}
            height={500}
            className="max-w-sm h-auto object-fill"
          />
        </div>
      </div>

      <div className={imagePosition === "right" ? "md:order-1" : ""}>
        {isNew && (
          <p className="text-orange-600 tracking-[0.5em] text-sm mb-4">
            NEW PRODUCT
          </p>
        )}
        <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-wide">
          {title}
        </h2>
        <p className="text-gray-600 mb-8 leading-relaxed">{description}</p>

        <Button
          href={`/product/${slug}`}
          className="bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider transition-colors"
        >
          See Product
        </Button>
      </div>
    </section>
  );
}
