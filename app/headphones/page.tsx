import React from "react";
import { productsByCategory , categories  } from "@/data/product";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
const Headphones = () => {
  const headphoneCategory = productsByCategory.find(
    (cat) => cat.category === "headphones"
  );

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-black text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center tracking-wider">
            HEADPHONES
          </h1>
        </div>
      </section>
      {/* Main Content - Product Listings */}
      <main className="bg-white text-black container mx-auto px-4 py-16">
        {headphoneCategory?.items.map((product, index) => (
          <ProductCard
            key={product.id}
            imageSrc={product.images.main}
            imageAlt={product.images.Alt}
            title={product.name}
            description={product.description}
            imagePosition={index % 2 === 0 ? "left" : "right"}
            isNew={product.isNew}
            slug={product.slug}
          />
        ))}
        {/* Category Cards Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 my-24">
            {
                categories.map((cat) => (
                  <CategoryCard
                    key={cat.name}
                    imageSrc={cat.img}
                    title={cat.name}
                    link={cat.href}
                  />
                ))
            }
        </section>
      </main>
    </div>
  );
};

export default Headphones;
