import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'cream-cleanser',
    name: 'Cream Cleanser',
    brand: 'Aïa',
    price: 28,
    description: 'Removes sunscreen & impurities without stripping. A gentle cream formula that leaves skin soft and balanced.',
    image: '/images/product-cleanser.jpg',
    category: 'cleanser',
    skinTags: ['Dry', 'Sensitive', 'All Types'],
    isPremium: true,
    step: 1,
    stepName: 'Cleanse',
  },
  {
    id: 'calming-toner',
    name: 'Calming Toner Mist',
    brand: 'Aïa',
    price: 24,
    description: 'Preps skin and reduces redness. A soothing botanical mist with hibiscus and rose water.',
    image: '/images/product-toner.jpg',
    category: 'toner',
    skinTags: ['Sensitive', 'Redness', 'All Types'],
    step: 2,
    stepName: 'Mist',
  },
  {
    id: 'barrier-serum',
    name: 'Barrier Serum',
    brand: 'Aïa',
    price: 42,
    description: 'Strengthens and smooths. Powered by moringa and black seed to repair and protect.',
    image: '/images/product-serum.jpg',
    category: 'serum',
    skinTags: ['Dry', 'Aging', 'All Types'],
    isPremium: true,
    step: 3,
    stepName: 'Treat',
  },
  {
    id: 'daily-moisturizer',
    name: 'Daily Moisturizer SPF 30',
    brand: 'Aïa',
    price: 36,
    description: 'Lightweight finish with broad spectrum protection. Non-greasy, fast-absorbing hydration.',
    image: '/images/product-moisturizer.jpg',
    category: 'moisturizer',
    skinTags: ['All Types', 'Oily', 'Combination'],
    step: 4,
    stepName: 'Hydrate + Protect',
  },
  {
    id: 'face-elixir',
    name: 'Botanical Face Elixir',
    brand: 'Aïa',
    price: 52,
    description: 'A luxurious blend of canola and moringa oils. Deep nourishment for a radiant glow.',
    image: '/images/product-oil.jpg',
    category: 'oil',
    skinTags: ['Dry', 'Aging', 'Dull'],
    isPremium: true,
  },
  {
    id: 'eye-cream',
    name: 'Reviving Eye Cream',
    brand: 'Aïa',
    price: 38,
    description: 'Targets fine lines and dark circles. Caffeine-infused with hibiscus extract.',
    image: '/images/product-eyecream.jpg',
    category: 'eye',
    skinTags: ['Aging', 'Dark Circles', 'All Types'],
  },
  {
    id: 'gentle-exfoliant',
    name: 'Gentle Exfoliating Cleanser',
    brand: 'Aïa',
    price: 32,
    description: 'Smooths texture without irritation. Natural enzymes reveal brighter skin.',
    image: '/images/product-exfoliant.jpg',
    category: 'exfoliant',
    skinTags: ['Dull', 'Combination', 'Oily'],
  },
  {
    id: 'night-cream',
    name: 'Night Repair Cream',
    brand: 'Aïa',
    price: 48,
    description: 'Rich overnight treatment with black seed and peptides. Wake to renewed skin.',
    image: '/images/product-nightcream.jpg',
    category: 'night',
    skinTags: ['Dry', 'Aging', 'All Types'],
    isPremium: true,
  },
];

export const routineProducts = products.filter((p) => p.step);

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getProductsByCategory = (category: string): Product[] =>
  products.filter((p) => p.category === category);
