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
  whatsappNumber: '918291429231',
  whatsappDisplay: '+91 82914 29231',
  whatsappUrl: 'https://wa.me/918291429231',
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

interface ProductOptions {
  price20?: number;
  isBestSeller?: boolean;
  isFeatured?: boolean;
  rating?: number;
  reviews?: number;
  desc?: string;
  extraImages?: string[];
  notes: { top: string[]; heart: string[]; base: string[] };
  character: string;
  longevity?: string;
  occasion?: string;
}

function makeProduct(
  slug: string,
  name: string,
  category: string,
  collectionSlug: Product['collectionSlug'],
  accentTheme: Product['accentTheme'],
  options: ProductOptions
): Product {
  const isSignature = Boolean(options.isBestSeller);
  const price20 = isSignature ? 250 : 200;
  const price50 = isSignature ? 400 : 350;
  const price100 = isSignature ? 550 : 500;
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
      ? 'Signature Best Perfume · Eau de Parfum'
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
      `${name} is part of the official Al-Mohammad Perfume lineup, embodying our motto “Luxury in Every Drop.” Housed in a crystal-clear rectangular Eau de Parfum bottle topped with our knurled matte-black monogram cap and framed by our gold geometric diamond packaging. Crafted with ${options.character.toLowerCase()} character for ${options.occasion ? options.occasion.toLowerCase() : 'everyday sophistication and lasting poise'}.`,
    images: [imgMain, ...extra],
    sizes: [
      { label: '20ml', volumeMl: 20, flOz: '0.68 FL.OZ', priceInr: price20 },
      { label: '50ml', volumeMl: 50, flOz: '1.7 FL.OZ', priceInr: price50 },
      { label: '100ml', volumeMl: 100, flOz: '3.4 FL.OZ', priceInr: price100 },
    ],
    notes: {
      top: options.notes.top,
      heart: options.notes.heart,
      base: options.notes.base,
    },
    accentTheme,
    specs: [
      { label: 'Brand House', value: 'Al-Mohammad Perfume' },
      { label: 'Lineup', value: options.isBestSeller ? 'Our Best Perfumes' : 'Our Premium Perfumes' },
      { label: 'Concentration', value: 'Eau de Parfum' },
      { label: 'Scent Character', value: options.character },
      { label: 'Ideal Occasion', value: options.occasion ?? 'Day & Evening Wear' },
      { label: 'Standard Volume', value: '20ml / 0.68 FL.OZ' },
      { label: 'Longevity', value: options.longevity ?? 'Long-lasting (6–8 hrs typical)' },
      { label: 'Packaging', value: 'White & champagne-gold geometric diamond box, black monogram cap' },
    ],
  };
}

/**
 * Complete 18-perfume catalog matching the user's official
 * "OUR PREMIUM PERFUMES" & "OUR OVER BEST PERFUMES" list,
 * complete with tailored Top / Heart / Base olfactory notes.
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
    notes: {
      top: ['Saffron', 'Blackberry', 'Bergamot'],
      heart: ['Damask Rose', 'Lavender', 'Incense'],
      base: ['Agarwood (Oud)', 'Amber', 'Velvet Musk'],
    },
    character: 'Rich · Floral · Royal Oud',
    occasion: 'Evening, Festive & Special Occasions',
    longevity: 'Long-lasting (8–10 hrs typical)',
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
    notes: {
      top: ['Blood Orange', 'Black Pepper', 'Lemon Zest'],
      heart: ['Cardamom', 'Violet Leaf', 'Geranium'],
      base: ['Leather', 'Vetiver', 'Cedarwood'],
    },
    character: 'Fresh · Spicy · Energetic',
    occasion: 'Daytime, Travel & Casual Luxury',
    longevity: 'Long-lasting (6–8 hrs typical)',
  }),
  makeProduct('cr-7', 'CR 7', 'Unisex Fragrances', 'unisex-fragrances', 'ivory', {
    price20: 599,
    isBestSeller: true,
    rating: 4.9,
    reviews: 38,
    notes: {
      top: ['Lavender', 'Cardamom', 'Bergamot'],
      heart: ['Cinnamon', 'Iris', 'Cedar'],
      base: ['Vanilla', 'Sandalwood', 'Ambergris'],
    },
    character: 'Aromatic · Warm · Modern',
    occasion: 'All-Day Confidence & Evening Outings',
    longevity: 'Long-lasting (7–9 hrs typical)',
  }),
  makeProduct('g-forza', 'G Forza', 'Luxury Collection', 'luxury-collection', 'champagne', {
    price20: 649,
    isBestSeller: true,
    rating: 4.8,
    reviews: 27,
    notes: {
      top: ['Mandarin', 'Pink Pepper', 'Elemi'],
      heart: ['Sage', 'Jasmine', 'Cashmere Wood'],
      base: ['Golden Amber', 'Patchouli', 'White Musk'],
    },
    character: 'Bold · Woody · Refined',
    occasion: 'Office, Dinners & Celebrations',
    longevity: 'Long-lasting (7–9 hrs typical)',
  }),
  makeProduct('jaguar-black', 'Jaguar Black', "Men's Perfumes", 'mens-perfumes', 'ivory', {
    price20: 649,
    isBestSeller: true,
    rating: 4.9,
    reviews: 35,
    notes: {
      top: ['Bitter Orange', 'Green Apple', 'Mandarin'],
      heart: ['Cardamom', 'Black Tea', 'Nutmeg'],
      base: ['Sandalwood', 'Tonka Bean', 'Dark Musk'],
    },
    character: 'Crisp · Deep · Masculine',
    occasion: 'Evening, Meetings & Signature Daily Wear',
    longevity: 'Long-lasting (8–10 hrs typical)',
  }),
  makeProduct('gucci-oud', 'Gucci Oud', 'Oud Collection', 'oud-collection', 'champagne', {
    price20: 699,
    isBestSeller: true,
    rating: 4.9,
    reviews: 41,
    notes: {
      top: ['Pear', 'Raspberry', 'Saffron'],
      heart: ['Bulgarian Rose', 'Orange Blossom', 'Oud Accords'],
      base: ['Natural Oud', 'Patchouli', 'Warm Amber'],
    },
    character: 'Opulent · Sweet · Woody Oud',
    occasion: 'Weddings, Nights & Statement Gifting',
    longevity: 'Long-lasting (8–10 hrs typical)',
  }),

  // Column 1 — OUR PREMIUM PERFUMES
  makeProduct('french-2000', 'French 2000', 'Arabian Collection', 'arabian-collection', 'champagne', {
    price20: 549,
    rating: 4.8,
    reviews: 22,
    notes: {
      top: ['Bergamot', 'Sweet Citrus', 'Neroli'],
      heart: ['White Floral', 'Rose', 'Warm Spices'],
      base: ['Amber', 'Sandalwood', 'Soft Musk'],
    },
    character: 'Classic · Floral · Champagne Warmth',
    occasion: 'Everyday Elegance & Gatherings',
  }),
  makeProduct('noor', 'NooR', 'Arabian Collection', 'arabian-collection', 'lavender', {
    price20: 599,
    rating: 4.9,
    reviews: 29,
    notes: {
      top: ['Saffron', 'Honeyed Peach', 'Bergamot'],
      heart: ['Arabian Jasmine', 'Rose Petals', 'Orchid'],
      base: ['Golden Amber', 'Vanilla', 'Cashmere Musk'],
    },
    character: 'Radiant · Oriental · Luminous',
    occasion: 'Festivals, Dinners & Gift Giving',
    longevity: 'Long-lasting (8–9 hrs typical)',
  }),
  makeProduct('royal-nadisa', 'Royal Nadisa', 'Arabian Collection', 'arabian-collection', 'champagne', {
    price20: 649,
    rating: 4.8,
    reviews: 19,
    notes: {
      top: ['Saffron', 'Cinnamon Bark', 'Cardamom'],
      heart: ['Taif Rose', 'Olibanum', 'Honey'],
      base: ['Labdanum', 'Agarwood', 'Ambergris'],
    },
    character: 'Regal · Spiced · Arabian Amber',
    occasion: 'Royal Evenings & Ceremonial Wear',
    longevity: 'Long-lasting (8–10 hrs typical)',
  }),
  makeProduct('bvrning-oudh', 'Bvrning Oudh', 'Oud Collection', 'oud-collection', 'champagne', {
    price20: 699,
    rating: 4.9,
    reviews: 26,
    notes: {
      top: ['Smoky Incense', 'Pink Pepper', 'Saffron'],
      heart: ['Leather', 'Guaiac Wood', 'Turkish Rose'],
      base: ['Smoked Oud', 'Vetiver', 'Dark Amber'],
    },
    character: 'Smoky · Intense · Woody Oud',
    occasion: 'Winter Nights & Bold Statements',
    longevity: 'Long-lasting (9–11 hrs typical)',
  }),
  makeProduct('aqva-d1-dzo', 'Aqva D1 Dzo', 'Unisex Fragrances', 'unisex-fragrances', 'ivory', {
    price20: 599,
    rating: 4.8,
    reviews: 21,
    notes: {
      top: ['Sea Breeze', 'Calabrian Bergamot', 'Lime'],
      heart: ['Rosemary', 'Marine Notes', 'Jasmine'],
      base: ['Driftwood', 'White Patchouli', 'Clean Musk'],
    },
    character: 'Aquatic · Crisp · Refreshing',
    occasion: 'Summer Days, Office & Active Wear',
    longevity: 'Long-lasting (6–8 hrs typical)',
  }),
  makeProduct('cwi', 'CWI', 'Luxury Collection', 'luxury-collection', 'ivory', {
    price20: 599,
    rating: 4.7,
    reviews: 17,
    notes: {
      top: ['Peppermint', 'Sea Water', 'Coriander'],
      heart: ['Lavender', 'Neroli', 'Sandalwood'],
      base: ['Cedarwood', 'Oakmoss', 'Amber'],
    },
    character: 'Cool · Clean · Contemporary',
    occasion: 'Daily Wear & Bright Mornings',
  }),

  // Column 2 — OUR PREMIUM PERFUMES
  makeProduct('real-xx', 'Real XX', 'Luxury Collection', 'luxury-collection', 'lavender', {
    price20: 599,
    rating: 4.8,
    reviews: 23,
    notes: {
      top: ['Lemon', 'Sage', 'Sweet Praline'],
      heart: ['Cinnamon', 'Cardamom', 'Balsam'],
      base: ['Ebony Wood', 'Black Amber', 'Patchouli'],
    },
    character: 'Magnetic · Sweet · Spicy',
    occasion: 'Night Out & Modern Statement',
    longevity: 'Long-lasting (7–9 hrs typical)',
  }),
  makeProduct('blue-channel', 'Blue Channel', "Men's Perfumes", 'mens-perfumes', 'ivory', {
    price20: 649,
    rating: 4.9,
    reviews: 34,
    notes: {
      top: ['Grapefruit', 'Lemon', 'Mint'],
      heart: ['Ginger', 'Nutmeg', 'Jasmine'],
      base: ['Incense', 'Sandalwood', 'Cedarwood'],
    },
    character: 'Woody · Aromatic · Timeless',
    occasion: 'Boardroom, Evening & Signature Wear',
    longevity: 'Long-lasting (8–10 hrs typical)',
  }),
  makeProduct('polo-sports', 'Polo Sports', "Men's Perfumes", 'mens-perfumes', 'ivory', {
    price20: 599,
    rating: 4.8,
    reviews: 20,
    notes: {
      top: ['Bergamot', 'Mandarin', 'Mint Leaf'],
      heart: ['Seagrass', 'Lavender', 'Geranium'],
      base: ['Sandalwood', 'White Musk', 'Cedar'],
    },
    character: 'Sporty · Breezy · Energetic',
    occasion: 'Daytime, Gym & Weekend Outings',
  }),
  makeProduct('e-legend', 'E Legend', "Men's Perfumes", 'mens-perfumes', 'ivory', {
    price20: 599,
    rating: 4.8,
    reviews: 18,
    notes: {
      top: ['Bergamot', 'Pineapple Leaf', 'Lavender'],
      heart: ['Red Apple', 'Rose', 'Dried Fruits'],
      base: ['Tonka Bean', 'Sandalwood', 'Oakmoss'],
    },
    character: 'Refined · Fruity · Fougère',
    occasion: 'Work, Date Nights & All Seasons',
    longevity: 'Long-lasting (7–9 hrs typical)',
  }),
  makeProduct('bright-crystal', 'Bright Crystal', "Women's Perfumes", 'womens-perfumes', 'lavender', {
    price20: 649,
    rating: 4.9,
    reviews: 32,
    notes: {
      top: ['Yuzu', 'Pomegranate', 'Iced Accord'],
      heart: ['Peony', 'Magnolia', 'Lotus Flower'],
      base: ['Mahogany Wood', 'Plant Amber', 'Soft Musk'],
    },
    character: 'Luminous · Floral · Delicate',
    occasion: 'Brunches, Celebrations & Daily Grace',
    longevity: 'Long-lasting (6–8 hrs typical)',
  }),
  makeProduct('white-musk', 'White Musk', "Women's Perfumes", 'womens-perfumes', 'ivory', {
    price20: 549,
    rating: 4.9,
    reviews: 37,
    notes: {
      top: ['Cotton Blossom', 'Aldehydes', 'Pear'],
      heart: ['White Lily', 'Jasmine', 'Iris'],
      base: ['Pure White Musk', 'Creamy Sandalwood', 'Soft Vanilla'],
    },
    character: 'Pure · Powdery · Serene',
    occasion: 'Everyday Luxury & Layering',
    longevity: 'Long-lasting (7–8 hrs typical)',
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
