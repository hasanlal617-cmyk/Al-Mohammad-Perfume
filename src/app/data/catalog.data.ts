import { BrandPillar, CollectionCategory, Product, Testimonial } from '../models/product.model';

export const BRAND_IDENTITY = {
  name: 'AL-MOHAMMAD PERFUME',
  displayName: 'Al-Mohammad',
  tagline: 'Luxury in Every Drop',
  logoFull: 'images/brand/al-mohammad-logo.png',
  monogram: 'images/brand/al-mohammad-monogram.png',
  heroTrioImage: 'images/products/hero-trio.webp',
  atelierImage: 'images/brand/atelier-story.webp',
  heroVideo: 'videos/purple-oud-hero.mp4',
  heroPoster: 'images/perfumes/purple-oud.webp',
  instagramHandle: '@al_mohammad_perfume_01',
  instagramUrl: 'https://www.instagram.com/al_mohammad_perfume_01?evlk=dThob2d5c2dhMTRs',
  whatsappDisplay: '+91 — Update WhatsApp Number',
  whatsappUrl: 'https://wa.me/',
  contactEmailPlaceholder: 'concierge@almohammadperfume.example',
  locationPlaceholder: 'India — Boutique address to be updated',
};

export const COLLECTIONS: CollectionCategory[] = [
  {
    slug: 'oud-collection',
    name: 'Oud Collection',
    tagline: 'Purple Oud · Bvrning Oudh · Gucci Oud',
    description: 'Deep, poised oud creations presented in Al-Mohammad Perfume white-and-gold geometric diamond packaging.',
    image: 'images/perfumes/purple-oud.webp',
    accentColor: '#E9DDF5',
  },
  {
    slug: 'arabian-collection',
    name: 'Arabian Collection',
    tagline: 'NooR · Royal Nadisa · French 2000',
    description: 'Classic warmth reimagined in minimalist Al-Mohammad glass flacons with crowned gold monogram labels.',
    image: 'images/perfumes/royal-nadisa.webp',
    accentColor: '#F3EBD8',
  },
  {
    slug: 'luxury-collection',
    name: 'Luxury Collection',
    tagline: 'Real XX · G Forza · CWI',
    description: 'Distinguished signature editions crafted for effortless day-to-evening sophistication.',
    image: 'images/perfumes/g-forza.webp',
    accentColor: '#F8F6F0',
  },
  {
    slug: 'mens-perfumes',
    name: "Men's Perfumes",
    tagline: 'Blue Channel · Polo Sports · Jaguar Black · E Legend',
    description: 'Confident modern compositions finished with our knurled matte-black monogram cap.',
    image: 'images/perfumes/blue-channel.webp',
    accentColor: '#EFECE6',
  },
  {
    slug: 'womens-perfumes',
    name: "Women's Perfumes",
    tagline: 'Bright Crystal · White Musk',
    description: 'Luminous, graceful blends designed for soft brilliance and lasting elegance.',
    image: 'images/perfumes/bright-crystal.webp',
    accentColor: '#F6EDF4',
  },
  {
    slug: 'unisex-fragrances',
    name: 'Unisex Fragrances',
    tagline: 'Aqva D1 Dzo · F1 · CR 7',
    description: 'Versatile contemporary editions tailored to leave an unforgettable signature.',
    image: 'images/perfumes/aqva-d1-dzo.webp',
    accentColor: '#EDE6F5',
  },
];

function makeProduct(
  slug: string,
  name: string,
  category: string,
  collectionSlug: Product['collectionSlug'],
  accentTheme: Product['accentTheme'],
  options: {
    price20?: number;
    isBestSeller?: boolean;
    isFeatured?: boolean;
    rating?: number;
    reviews?: number;
    desc?: string;
    extraImages?: string[];
  } = {}
): Product {
  const price20 = options.price20 ?? 599;
  const imgMain = `images/perfumes/${slug}.webp`;
  const extra = options.extraImages ?? [
    'images/products/purple-oud-box.webp',
    'images/products/purple-oud-cap.webp',
  ];

  return {
    id: slug,
    slug,
    name,
    subtitle: options.isBestSeller
      ? 'Our Best Perfumes · Eau de Parfum'
      : 'Our Premium Perfumes · Eau de Parfum',
    category,
    collectionSlug,
    priceInr: price20,
    concentration: 'Eau de Parfum',
    isFeatured: options.isFeatured ?? false,
    isBestSeller: options.isBestSeller ?? false,
    rating: options.rating ?? 4.8,
    reviewCount: options.reviews ?? 24,
    shortDescription:
      options.desc ??
      `${name} by Al-Mohammad Perfume — presented in our signature transparent rectangular glass bottle, textured black monogram cap, and white-and-gold diamond box.`,
    longDescription:
      `${name} is part of the official Al-Mohammad Perfume lineup, embodying our motto “Luxury in Every Drop.” Housed in a crystal-clear rectangular Eau de Parfum bottle topped with our knurled matte-black monogram cap and framed by our gold geometric diamond packaging. Official olfactory notes, longevity metrics, and final retail pricing can be updated once supplied.`,
    images: [imgMain, ...extra],
    sizes: [
      { label: '20ml', volumeMl: 20, flOz: '0.68 FL.OZ', priceInr: price20 },
      { label: '50ml', volumeMl: 50, flOz: '1.7 FL.OZ', priceInr: Math.round(price20 * 2.15) },
      { label: '100ml', volumeMl: 100, flOz: '3.4 FL.OZ', priceInr: Math.round(price20 * 3.6) },
    ],
    notes: {
      top: ['[Top note — awaiting official formula details]'],
      heart: ['[Heart note — awaiting official formula details]'],
      base: ['[Base note — awaiting official formula details]'],
      noteDisclaimer:
        'Fragrance notes, longevity, and ingredient lists are kept as placeholders until confirmed by Al-Mohammad Perfume.',
    },
    accentTheme,
    specs: [
      { label: 'Brand House', value: 'Al-Mohammad Perfume' },
      { label: 'Lineup', value: options.isBestSeller ? 'Our Best Perfumes' : 'Our Premium Perfumes' },
      { label: 'Concentration', value: 'Eau de Parfum' },
      { label: 'Standard Volume', value: '20ml / 0.68 FL.OZ' },
      { label: 'Packaging', value: 'White & champagne-gold geometric diamond box, black monogram cap' },
      { label: 'Ingredients', value: '[Placeholder — update with official list]', placeholder: true },
    ],
  };
}

/**
 * Complete 18-perfume catalog matching the user's official
 * "OUR PREMIUM PERFUMES" & "OUR OVER BEST PERFUMES" list.
 */
export const PRODUCTS: Product[] = [
  // Column 3 — OUR OVER BEST PERFUMES (Featured Best Sellers)
  makeProduct('purple-oud', 'Purple Oud', 'Oud Collection', 'oud-collection', 'lavender', {
    price20: 699,
    isBestSeller: true,
    isFeatured: true,
    rating: 4.9,
    reviews: 46,
    desc: 'Our signature house icon — a transparent rectangular flacon showcasing luminous purple Eau de Parfum with a knurled matte-black monogram cap and white-and-gold geometric diamond box.',
    extraImages: [
      'images/products/purple-oud-macro.webp',
      'images/products/purple-oud-cap.webp',
      'images/products/purple-oud-box.webp',
      'images/products/hero-trio.webp',
    ],
  }),
  makeProduct('f1', 'F1', 'Unisex Fragrances', 'unisex-fragrances', 'champagne', {
    price20: 599,
    isBestSeller: true,
    rating: 4.8,
    reviews: 31,
  }),
  makeProduct('cr-7', 'CR 7', 'Unisex Fragrances', 'unisex-fragrances', 'ivory', {
    price20: 599,
    isBestSeller: true,
    rating: 4.9,
    reviews: 38,
  }),
  makeProduct('g-forza', 'G Forza', 'Luxury Collection', 'luxury-collection', 'champagne', {
    price20: 649,
    isBestSeller: true,
    rating: 4.8,
    reviews: 27,
  }),
  makeProduct('jaguar-black', 'Jaguar Black', "Men's Perfumes", 'mens-perfumes', 'ivory', {
    price20: 649,
    isBestSeller: true,
    rating: 4.9,
    reviews: 35,
  }),
  makeProduct('gucci-oud', 'Gucci Oud', 'Oud Collection', 'oud-collection', 'champagne', {
    price20: 699,
    isBestSeller: true,
    rating: 4.9,
    reviews: 41,
  }),

  // Column 1 — OUR PREMIUM PERFUMES
  makeProduct('french-2000', 'French 2000', 'Arabian Collection', 'arabian-collection', 'champagne', {
    price20: 549,
    rating: 4.8,
    reviews: 22,
  }),
  makeProduct('noor', 'NooR', 'Arabian Collection', 'arabian-collection', 'lavender', {
    price20: 599,
    rating: 4.9,
    reviews: 29,
  }),
  makeProduct('royal-nadisa', 'Royal Nadisa', 'Arabian Collection', 'arabian-collection', 'champagne', {
    price20: 649,
    rating: 4.8,
    reviews: 19,
  }),
  makeProduct('bvrning-oudh', 'Bvrning Oudh', 'Oud Collection', 'oud-collection', 'champagne', {
    price20: 699,
    rating: 4.9,
    reviews: 26,
  }),
  makeProduct('aqva-d1-dzo', 'Aqva D1 Dzo', 'Unisex Fragrances', 'unisex-fragrances', 'ivory', {
    price20: 599,
    rating: 4.8,
    reviews: 21,
  }),
  makeProduct('cwi', 'CWI', 'Luxury Collection', 'luxury-collection', 'ivory', {
    price20: 599,
    rating: 4.7,
    reviews: 17,
  }),

  // Column 2 — OUR PREMIUM PERFUMES
  makeProduct('real-xx', 'Real XX', 'Luxury Collection', 'luxury-collection', 'lavender', {
    price20: 599,
    rating: 4.8,
    reviews: 23,
  }),
  makeProduct('blue-channel', 'Blue Channel', "Men's Perfumes", 'mens-perfumes', 'ivory', {
    price20: 649,
    rating: 4.9,
    reviews: 34,
  }),
  makeProduct('polo-sports', 'Polo Sports', "Men's Perfumes", 'mens-perfumes', 'ivory', {
    price20: 599,
    rating: 4.8,
    reviews: 20,
  }),
  makeProduct('e-legend', 'E Legend', "Men's Perfumes", 'mens-perfumes', 'ivory', {
    price20: 599,
    rating: 4.8,
    reviews: 18,
  }),
  makeProduct('bright-crystal', 'Bright Crystal', "Women's Perfumes", 'womens-perfumes', 'lavender', {
    price20: 649,
    rating: 4.9,
    reviews: 32,
  }),
  makeProduct('white-musk', 'White Musk', "Women's Perfumes", 'womens-perfumes', 'ivory', {
    price20: 549,
    rating: 4.9,
    reviews: 37,
  }),
];

export const BRAND_PILLARS: BrandPillar[] = [
  {
    number: '01',
    icon: 'sparkles',
    title: 'Premium Fragrance Quality',
    description:
      'Eighteen curated Eau de Parfum editions united under one refined Al-Mohammad Perfume standard.',
  },
  {
    number: '02',
    icon: 'gem',
    title: 'Signature House Identity',
    description:
      'Every bottle carries our crowned gold “A” monogram, clean white label, and black textured cap.',
  },
  {
    number: '03',
    icon: 'package',
    title: 'Sophisticated Packaging',
    description:
      'Crisp white boxes embossed with champagne-gold geometric diamonds — ready to gift or display.',
  },
  {
    number: '04',
    icon: 'compass',
    title: 'A Complete Fragrance Lineup',
    description:
      'From Purple Oud and Bvrning Oudh to Blue Channel, Bright Crystal, and White Musk.',
  },
];

export const DEMO_TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    author: 'Aarav M.',
    city: 'Mumbai',
    rating: 5,
    productName: 'Purple Oud',
    quote:
      'The presentation immediately stands out — the white and gold diamond box paired with the lavender bottle feels genuinely boutique and gift-ready.',
    isDemo: true,
  },
  {
    id: 'rev-2',
    author: 'Zoya K.',
    city: 'Delhi',
    rating: 5,
    productName: 'Bright Crystal',
    quote:
      'Clean minimalist bottle with the crowned gold monogram and knurled black cap. Every perfume in the lineup feels unified and classy.',
    isDemo: true,
  },
  {
    id: 'rev-3',
    author: 'Rohan S.',
    city: 'Hyderabad',
    rating: 5,
    productName: 'Blue Channel',
    quote:
      'Love having 18 distinct options from one house — easy to pick favorites like Gucci Oud, Jaguar Black, and CR 7 for every occasion.',
    isDemo: true,
  },
];
