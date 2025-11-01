import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  imageSrc: string;
  title: string;
  link: string;
}

export function CategoryCard({ imageSrc, title, link }: CategoryCardProps) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Floating Image */}
      <div className="absolute -top-16 group-hover:-top-20 transition-all duration-300">
        <Image
          src={imageSrc}
          alt={title}
          width={160}
          height={160}
          className="w-32 h-32 object-contain mx-auto drop-shadow-lg transition-transform group-hover:scale-105"
        />
      </div>

      {/* Card */}
      <div className="bg-gray-100 rounded-lg pt-20 pb-8 px-16 text-center group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <h3 className="text-lg font-bold mb-4 tracking-wider mt-6">{title}</h3>
        <Link
          href={link}
          className="text-gray-600 hover:text-orange-600 font-semibold uppercase text-sm tracking-wide transition-colors inline-flex items-center gap-2"
        >
          Shop
          <span className="text-orange-600">›</span>
        </Link>
      </div>
    </div>
  );
}
