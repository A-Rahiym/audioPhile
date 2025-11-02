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
  if (!product) return <p>Product not found</p>
  return <ProductDetail product={product} />;
}
