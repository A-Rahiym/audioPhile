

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
  quantity?: number;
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
        quantity: 0,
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
        quantity: 0,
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
        quantity: 0,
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

  {
  category: "speakers",
  items: [
    {
      id: "zx9",
      slug: "zx9",
      name: "ZX9 SPEAKER",
      category: "speakers",
      isNew: true,
      price: 4500,
      description:
        "Upgrade your sound system with the all new ZX9 active speaker. It’s a bookshelf speaker system that offers truly wireless connectivity -- creating new possibilities for more pleasing and practical audio setups.",
      features: [
        "Connect via Bluetooth or nearly any wired source. This speaker features optical, digital coaxial, USB Type-B, stereo RCA, and stereo XLR inputs, allowing you to have up to five wired source devices connected for easy switching. Improved bluetooth technology offers near lossless audio quality at up to 328ft (100m).",
        "Discover clear, more natural sounding highs than the competition with ZX9’s signature planar diaphragm tweeter. Equally important is its powerful room-shaking bass courtesy of a 6.5” aluminum alloy bass unit. Enjoy equal sound quality in both large and small rooms with a speaker capable of responding even to subtle waveforms."
      ],
      inTheBox: [
        { quantity: "2x", name: "Speaker Unit" },
        { quantity: "2x", name: "Speaker Cloth Panel" },
        { quantity: "1x", name: "3.5mm 10m Audio Cable" },
        { quantity: "1x", name: "10m Optical Cable" }
      ],
      images: {
        main: "/products/speakers/black0.png",
        Alt: "ZX9 Speaker - Black",
        gallery: [
          "/products/speakers/black1.png",
          "/products/speakers/black2.png",
          "/products/speakers/black3.png"
        ]
      },
      relatedProducts: [
        { id: "xx99-mark-ii", name: "XX99 MARK II", image: "/products/headphones/black0.jpg", imageAlt: "XX99 MARK II Headphones" },
        { id: "xx99-mark-i", name: "XX99 MARK I", image: "/products/headphones/white0.jpg", imageAlt: "XX99 MARK I Headphones" },
        { id: "xx59", name: "XX59", image: "/products/headphones/golden0.jpg", imageAlt: "XX59 Headphones" }
      ]
    },

    {
      id: "zx7",
      slug: "zx7",
      quantity: 0,
      name: "ZX7 SPEAKER",
      category: "speakers",
      isNew: false,
      price: 3500,
      description:
        "Stream high quality sound wirelessly with minimal to no loss. The ZX7 speaker uses high-end audiophile components that represent the top of the line powered speakers for home or studio use.",
      features: [
        "Reap the advantages of a flat diaphragm tweeter cone. This provides a fast response rate and excellent high frequencies that lower tiered bookshelf speakers cannot provide. The woofers are made from aluminum that produces a unique and clear sound. XLR inputs allow you to connect to a mixer for more advanced usage.",
        "The ZX7 speaker is the perfect blend of stylish design and high performance. It houses an encased MDF wooden enclosure which minimises acoustic resonance. Dual connectivity allows pairing through bluetooth or traditional optical and RCA input. Switch input sources and control volume at your fingertips with the included wireless remote."
      ],
      inTheBox: [
        { quantity: "2x", name: "Speaker Unit" },
        { quantity: "2x", name: "Speaker Cloth Panel" },
        { quantity: "1x", name: "User Manual" },
        { quantity: "1x", name: "3.5mm 7.5m Audio Cable" },
        { quantity: "1x", name: "7.5m Optical Cable" }
      ],
      images: {
        main: "/products/speakers/dark0.png",
        Alt: "ZX7 Speaker",
        gallery: [
          "/products/speakers/dark1.png",
          "/products/speakers/dark2.png",
          "/products/speakers/dark3.png"
        ]
      },
      relatedProducts: [
        { id: "zx9", name: "ZX9", image: "/products/speakers/black0.png", imageAlt: "ZX9 Speaker" },
        { id: "xx99-mark-ii", name: "XX99 MARK II", image: "/products/headphones/black0.jpg", imageAlt: "XX99 MARK II Headphones" },
        { id: "xx59", name: "XX59", image: "/products/headphones/golden0.jpg", imageAlt: "XX59 Headphones" }
      ]
    }
  ]
},
{
  category: "earphones",
  items: [
    {
      id: "yx1",
      slug: "yx1",
      quantity: 0,
      name: "YX1 WIRELESS EARPHONES",
      category: "earphones",
      isNew: true,
      price: 599,
      description:
        "Tailor your listening experience with bespoke dynamic drivers from the new YX1 Wireless Earphones. Enjoy incredible high-fidelity sound even in noisy environments with its active noise cancellation feature.",
      features: [
        "Experience unrivalled stereo sound thanks to innovative acoustic technology. With improved ergonomics designed for full day wearing, these revolutionary earphones have been finely crafted to provide you with the perfect fit, delivering complete comfort all day long while enjoying exceptional noise isolation and truly immersive sound.",
        "The YX1 Wireless Earphones features customizable controls for volume, music, calls, and voice assistants built into both earbuds. The new 7-hour battery life can be extended up to 28 hours with the charging case, giving you uninterrupted play time. Exquisite craftsmanship with a splash resistant design now available in an all new white and grey color scheme as well as the popular classic black."
      ],
      inTheBox: [
        { quantity: "2x", name: "Earphone Unit" },
        { quantity: "6x", name: "Multi-size Earplugs" },
        { quantity: "1x", name: "User Manual" },
        { quantity: "1x", name: "USB-C Charging Cable" },
        { quantity: "1x", name: "Travel Pouch" }
      ],
      images: {
        main: "/products/earphones/black0.png",
        Alt: "YX1 Wireless Earphones",
        gallery: [
          "/products/earphones/black1.png",
          "/products/earphones/black2.png",
          "/products/earphones/black3.png"
        ]
      },
      relatedProducts: [
        { id: "xx99-mark-ii", name: "XX99 MARK II", image: "/products/headphones/black0.jpg", imageAlt: "XX99 MARK II Headphones" },
        { id: "zx9-speaker", name: "ZX9 Speaker", image: "/products/speakers/black0.png", imageAlt: "ZX9 Speaker" },
        { id: "xx59", name: "XX59", image: "/products/headphones/golden0.jpg", imageAlt: "XX59 Headphones" }
      ]
    }
  ]
}

  // Speakers and Earphones will follow the same structure with `slug` and `imageAlt`
];
