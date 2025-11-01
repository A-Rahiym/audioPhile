"use client";

import React, { useState } from "react";
import Link from "next/link";
// ============================================================================
// TYPE DEFINITIONS
// ============================================================================
interface Product {
  id: string;
  name: string;
  category: string;
  isNew: boolean;
  price: number;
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

// ============================================================================
// BUTTON COMPONENT
// ============================================================================

function Button({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-block px-6 py-2 rounded ${className}`}
    >
      {children}
    </Link>
  );
}

// ============================================================================
// QUANTITY SELECTOR COMPONENT
// ============================================================================

function QuantitySelector({
  quantity,
  setQuantity,
}: {
  quantity: number;
  setQuantity: (q: number) => void;
}) {
  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increase = () => setQuantity(quantity + 1);

  return (
    <div className="flex items-center bg-gray-100 px-4 py-2">
      <button
        onClick={decrease}
        className="text-gray-500 hover:text-orange-600 px-3 py-2 font-bold"
      >
        -
      </button>
      <span className="px-4 font-bold">{quantity}</span>
      <button
        onClick={increase}
        className="text-gray-500 hover:text-orange-600 px-3 py-2 font-bold"
      >
        +
      </button>
    </div>
  );
}

// ============================================================================
// FEATURES LIST COMPONENT
// ============================================================================

function FeaturesList({ features }: { features: string[] }) {
  return (
    <div className="space-y-6">
      {features.map((feature, index) => (
        <p key={index} className="text-gray-600 leading-relaxed">
          {feature}
        </p>
      ))}
    </div>
  );
}

// ============================================================================
// IN THE BOX COMPONENT
// ============================================================================

function InTheBox({ items }: { items: Array<{ quantity: string; name: string }> }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">IN THE BOX</h2>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className="text-orange-600 font-bold mr-6 min-w-[3rem]">
              {item.quantity}
            </span>
            <span className="text-gray-600">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ============================================================================
// PRODUCT GALLERY COMPONENT
// ============================================================================

function ProductGallery({ images }: { images: string[] }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 my-24">
      <div className="grid grid-rows-2 gap-6">
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={images[0]}
            alt="Product detail 1"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={images[1]}
            alt="Product detail 2"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="bg-gray-100 rounded-lg overflow-hidden">
        <img
          src={images[2]}
          alt="Product main"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}

// ============================================================================
// RELATED PRODUCT COMPONENT
// ============================================================================

function RelatedProduct({
  imageSrc,
  title,
  productId,
}: {
  imageSrc: string;
  title: string;
  productId: string;
}) {
  return (
    <div className="text-center">
      <div className="bg-gray-100 rounded-lg p-8 mb-6 flex items-center justify-center">
        <img
          src={imageSrc}
          alt={title}
          className="w-full max-w-xs h-auto object-contain"
        />
      </div>
      <h3 className="text-xl font-bold mb-6 tracking-wide">{title}</h3>
      <Button
        href={`/product/${productId}`}
        className="bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider transition-colors text-sm"
      >
        See Product
      </Button>
    </div>
  );
}

// ============================================================================
// PRODUCT HERO COMPONENT
// ============================================================================

function ProductHero({
  product,
  quantity,
  setQuantity,
}: {
  product: Product;
  quantity: number;
  setQuantity: (q: number) => void;
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
      <div className="bg-gray-100 rounded-lg p-12 flex items-center justify-center">
        <img
          src={product.images.main}
          alt={product.name}
          className="w-full max-w-md h-auto object-contain"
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
        <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
        <p className="text-2xl font-bold mb-8">${product.price.toLocaleString()}</p>

        <div className="flex items-center gap-4">
          <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
          <Button
            href="#"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-wider transition-colors"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// MAIN PRODUCT PAGE COMPONENT
// ============================================================================

export default function ProductDetail({ product }: ProductPageProps) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-12">
          <Link href="/" className="text-gray-500 hover:text-orange-600 text-sm">
            Go Back
          </Link>
        </nav>

        {/* Product Hero */}
        <ProductHero product={product} quantity={quantity} setQuantity={setQuantity} />

        {/* Features & In The Box */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 my-24">
          <div>
            <h2 className="text-3xl font-bold mb-8">FEATURES</h2>
            <FeaturesList features={product.features} />
          </div>
          <InTheBox items={product.inTheBox} />
        </section>

        {/* Product Gallery */}
        <ProductGallery images={product.images.gallery} />

        {/* Related Products */}
        <section className="my-24">
          <h2 className="text-3xl font-bold text-center mb-12">YOU MAY ALSO LIKE</h2>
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