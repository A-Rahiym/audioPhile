// Related Product Component - Shows related products in "You May Also Like" section
import { Button } from "@/components/ui/Button";
export function RelatedProduct({ imageSrc, title, productId }: { 
  imageSrc: string; 
  title: string; 
  productId: string 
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