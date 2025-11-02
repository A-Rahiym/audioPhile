"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "./QuantitySelector";
import { FeaturesList } from "./FeatureList";
import { InTheBox } from "./InTheBox";
import { ProductGallery } from "./ProductGallery";
import { RelatedProduct } from "./RelatedProduct";
import Image from "next/image";
import { CartItem, useCart } from "@/context/cartContext";


// Types
interface Product {
  id: string;
  name: string;
  category: string;
  isNew: boolean;
  price: number;
  slug: string;
  quantity: number;
  description: string;
  features: string[];
  inTheBox: Array<{ quantity: string; name: string }>;
  images: {
    main: string;
    gallery: string[];
  };
  relatedProducts: Array<{
    id: string;
    name: string;
    image: string;
  }>;
}

interface ProductPageProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductPageProps) {
  const { addToCart } = useCart();
  
  const handleAddToCart = () => {
  addToCart({
    id: product.id,
    name: product.name,
    category: product.category,
    slug: product.slug,
    quantity,
    isNew: product.isNew,
    price: product.price,
    description: product.description,
    features: product.features,
    image: product.images.main,
  });
};


  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-white text-black">
      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="text-gray-500 hover:text-orange-600 text-sm mb-12 flex items-center gap-2"
        >
          Go Back
        </button>

        {/* PRODUCT HERO — now inline */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="bg-gray-100 rounded-lg p-12 flex items-center justify-center relative w-full h-[350px] md:h-[500px]">
            <Image
              src={product.images.main}
              alt={product.name}
              fill
              className="object-contain"
              priority
            />
          </div>
          <div>
            {product.isNew && (
              <p className="text-orange-600 tracking-[0.5em] text-sm mb-4">
                NEW PRODUCT
              </p>
            )}

            <h1 className="text-3xl md:text-4xl font-bold mb-6 tracking-wide">
              {product.name}
            </h1>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description}
            </p>

            <p className="text-2xl font-bold mb-8">
              ${product.price.toLocaleString()}
            </p>

            <div className="flex items-center gap-4">
             <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
              {/* <Button
                Click={() =>handleAddToCart()}
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider transition-colors"
              >
                Add to Cart
              </Button> */}
              <button onClick={() => handleAddToCart()} className="inline-block px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider transition-colors">
                Add to Cart
              </button>
            </div>
          </div>
        </section>

        {/* FEATURES + IN THE BOX */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 my-24">
          <div>
            <h2 className="text-3xl font-bold mb-8">FEATURES</h2>
            <FeaturesList features={product.features} />
          </div>
          <InTheBox items={product.inTheBox} />
        </section>

        {/* GALLERY */}
        <ProductGallery images={product.images.gallery} />

        {/* RELATED PRODUCTS */}
        <section className="my-24">
          <h2 className="text-3xl font-bold text-center mb-12">
            YOU MAY ALSO LIKE
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.relatedProducts.map((related) => (
              <RelatedProduct
                key={related.id}
                imageSrc={related.image}
                title={related.name}
                productId={related.id}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
