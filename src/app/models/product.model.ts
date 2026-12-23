export type CollectionSlug =
  | 'oud-collection'
  | 'arabian-collection'
  | 'luxury-collection'
  | 'mens-perfumes'
  | 'womens-perfumes'
  | 'unisex-fragrances';

export interface ProductSize {
  label: string;
  volumeMl: number;
  flOz: string;
  priceInr: number;
}

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
  noteDisclaimer?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  collectionSlug: CollectionSlug;
  priceInr: number;
  concentration: string;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  longDescription: string;
  images: string[];
  sizes: ProductSize[];
  notes: FragranceNotes;
  accentTheme: 'lavender' | 'champagne' | 'ivory';
  specs: { label: string; value: string; placeholder?: boolean }[];
}

export interface CollectionCategory {
  slug: CollectionSlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  accentColor: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  sizeLabel: string;
  priceInr: number;
  quantity: number;
  isBestSeller?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  city: string;
  rating: number;
  productName: string;
  quote: string;
  isDemo: boolean;
}

export interface BrandPillar {
  number: string;
  icon: 'sparkles' | 'gem' | 'package' | 'compass';
  title: string;
  description: string;
}
