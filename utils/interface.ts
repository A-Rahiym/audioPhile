export interface Product {
  id: string;
  name: string;
  category: string;
  slug: string;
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