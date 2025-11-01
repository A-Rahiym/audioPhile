import ProductDetail from "@/components/ProductDetail";
import { productsByCategory } from "@/data/product";
import { Product } from "@/utils/interface";

// Flatten all products
const products: Product[] = productsByCategory.flatMap(cat => cat.items);

interface Props {
  params: { slug: string };
}

export default async function ProductPageWrapper({ params }: Props) {
  // If params is a Promise, unwrap it first (for experimental server component behavior)
  const {slug} = await params; // unwrap if needed
  const product = products.find(p => p.slug === slug);
  console.log("Fetched product for slug:", slug, product);
  if (!product) return <p>Product not found</p>;
    console.log("Rendering product page for:", product.name);
  return <ProductDetail product={product} />;
}
