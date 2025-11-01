

export interface ProductCategory {
  category: "headphones" | "speakers" | "earphones";
  items: ProductData[];
}


export const categories = [
  { name: "HEADPHONES", img: "/hp.png", href: "/headphones" },
  { name: "SPEAKERS", img: "/s2.png", href: "/speakers" },
  { name: "EARPHONES", img: "/images/home/desktop/earphones.png", href: "/earphones" },
];

export interface ProductData {
  id: string;
  slug: string;
  name: string;
  category: "headphones" | "speakers" | "earphones";
  isNew: boolean;
  price: number;
  description: string;
  features: string[];
  inTheBox: Array<{ quantity: string; name: string }>;
  images: {
    main: string;
    Alt: string;
    gallery: string[]; // Updated to be an array
  };
  relatedProducts: Array<{ id: string; name: string; image: string; imageAlt: string }>;
}

// ==================== PRODUCTS BY CATEGORY ====================
export const productsByCategory: {
  category: "headphones" | "speakers" | "earphones";
  items: ProductData[];
}[] = [
  {
    category: "headphones",
    items: [
      {
        id: "xx99-mark-ii",
        slug: "xx99-mark-ii",
        name: "XX99 MARK II HEADPHONES",
        category: "headphones",
        isNew: true,
        price: 2999,
        description:
          "The new XX99 Mark II headphones is the pinnacle of pristine audio. It redefines your premium headphone experience by reproducing the balanced depth and precision of studio-quality sound.",
        features: [
          "Featuring a genuine leather head band and premium earcups, these headphones deliver superior comfort for those who like to enjoy endless listening. It includes intuitive controls designed for any situation. Whether you're taking a business call or just in your own personal space, the auto on/off and pause features ensure that you'll never miss a beat.",
          "The advanced Active Noise Cancellation with built-in equalizer allow you to experience your audio world on your terms. It lets you enjoy your audio in peace, but quickly interact with your surroundings when you need to. Combined with Bluetooth 5.0 compliant connectivity and 17 hour battery life, the XX99 Mark II headphones give you superior sound, cutting-edge technology, and a modern design aesthetic."
        ],
        inTheBox: [
          { quantity: "1x", name: "Headphone Unit" },
          { quantity: "2x", name: "Replacement Earcups" },
          { quantity: "1x", name: "User Manual" },
          { quantity: "1x", name: "3.5mm 5m Audio Cable" },
          { quantity: "1x", name: "Travel Bag" }
        ],
        images: {
          main: "/products/headphones/black0.jpg",
          Alt: "XX99 MARK II Headphones - Black",
          gallery: [
            "/products/headphones/black1.jpg",
            "/products/headphones/black2.jpg",
            "/products/headphones/black3.jpg"
          ]
        },
        relatedProducts: [
          { id: "xx99-mark-i", name: "XX99 MARK I", image: "/products/headphones/white0.jpg", imageAlt: "XX99 MARK I Headphones - White" },
          { id: "xx59", name: "XX59", image: "/products/headphones/golden0.jpg", imageAlt: "XX59 Headphones - Gold" },
          { id: "zx9-speaker", name: "ZX9 SPEAKER", image: "/hp.png", imageAlt: "ZX9 Speaker" }
        ]
      },

      {
        id: "xx99-mark-i",
        slug: "xx99-mark-i",
        name: "XX99 MARK I HEADPHONES",
        category: "headphones",
        isNew: false,
        price: 1750,
        description:
          "As the gold standard for headphones, the classic XX99 Mark I offers detailed and accurate audio reproduction for audiophiles, mixing engineers, and music aficionados alike in studios and on the go.",
        features: [
          "Precise audio reproduction with classic design.",
          "Comfortable earcups and durable headband for long listening sessions."
        ],
        inTheBox: [
          { quantity: "1x", name: "Headphone Unit" },
          { quantity: "2x", name: "Replacement Earcups" },
          { quantity: "1x", name: "User Manual" },
          { quantity: "1x", name: "3.5mm 5m Audio Cable" },
          { quantity: "1x", name: "Travel Bag" }
        ],
        images: {
          main: "/products/headphones/white0.jpg",
          Alt: "XX99 MARK I Headphones - White",
          gallery: [
            "/products/headphones/white1.jpg",
            "/products/headphones/white2.jpg",
            "/products/headphones/white3.jpg"
          ]
        },
        relatedProducts: [
          { id: "xx99-mark-ii", name: "XX99 MARK II", image: "/products/headphones/black0.jpg", imageAlt: "XX99 MARK II Headphones - Black" },
          { id: "xx59", name: "XX59", image: "/products/headphones/golden0.jpg", imageAlt: "XX59 Headphones - Gold" },
          { id: "zx9-speaker", name: "ZX9 SPEAKER", image: "/hp.png", imageAlt: "ZX9 Speaker" }
        ]
      },

      {
        id: "xx59",
        slug: "xx59",
        name: "XX59 HEADPHONES",
        category: "headphones",
        isNew: false,
        price: 899,
        description:
          "Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones. The stylish yet durable versatile wireless headset is a brilliant companion at home or on the move.",
        features: [
          "Compact, stylish design with great sound quality.",
          "Durable build for daily use and travel."
        ],
        inTheBox: [
          { quantity: "1x", name: "Headphone Unit" },
          { quantity: "2x", name: "Replacement Earcups" },
          { quantity: "1x", name: "User Manual" },
          { quantity: "1x", name: "3.5mm 5m Audio Cable" },
          { quantity: "1x", name: "Travel Bag" }
        ],
        images: {
          main: "/products/headphones/golden0.jpg",
          Alt: "XX59 Headphones - Gold",
          gallery: [
            "/products/headphones/golden1.jpg",
            "/products/headphones/golden2.jpg",
            "/products/headphones/golden3.jpg"
          ]
        },
        relatedProducts: [
          { id: "xx99-mark-ii", name: "XX99 MARK II", image: "/products/headphones/black0.jpg", imageAlt: "XX99 MARK II Headphones - Black" },
          { id: "xx99-mark-i", name: "XX99 MARK I", image: "/products/headphones/white0.jpg", imageAlt: "XX99 MARK I Headphones - White" },
          { id: "zx9-speaker", name: "ZX9 SPEAKER", image: "/hp.png", imageAlt: "ZX9 Speaker" }
        ]
      }
    ]
  },

  // Speakers and Earphones will follow the same structure with `slug` and `imageAlt`
];
