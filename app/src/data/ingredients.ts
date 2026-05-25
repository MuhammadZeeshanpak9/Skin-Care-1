import type { Ingredient } from '@/types';

export const ingredients: Ingredient[] = [
  {
    id: 'canola',
    name: 'Canola',
    origin: 'East African Highlands',
    description: 'Rich in omega fatty acids and vitamin E, canola oil forms a protective barrier while delivering deep, non-greasy hydration. Sourced from sustainable farms in the Ethiopian highlands.',
    benefits: ['Deep hydration', 'Barrier protection', 'Rich in omega-3s', 'Non-comedogenic'],
    image: '/images/ingredient-canola.jpg',
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus',
    origin: 'Nile Valley, Sudan',
    description: "Known as the 'botox plant,' hibiscus naturally firms and lifts. Its organic acids gently exfoliate while antioxidants protect against environmental stressors.",
    benefits: ['Natural exfoliation', 'Firms & lifts', 'Rich in antioxidants', 'Evens skin tone'],
    image: '/images/ingredient-hibiscus.jpg',
  },
  {
    id: 'moringa',
    name: 'Moringa',
    origin: 'Ghana & Nigeria',
    description: 'The miracle tree of Africa. Moringa leaf extract delivers 46 antioxidant compounds and essential amino acids that repair, protect, and revitalize skin at the cellular level.',
    benefits: ['46 antioxidants', 'Anti-inflammatory', 'Cellular repair', 'Purifying'],
    image: '/images/ingredient-moringa.jpg',
  },
  {
    id: 'blackseed',
    name: 'Black Seed',
    origin: 'Ancient Egypt',
    description: 'Revered since the time of Cleopatra, black seed oil (Nigella sativa) contains thymoquinone—a powerful compound that calms, heals, and restores skin balance.',
    benefits: ['Calms inflammation', 'Heals & restores', 'Anti-bacterial', 'Balances skin'],
    image: '/images/ingredient-blackseed.jpg',
  },
];
