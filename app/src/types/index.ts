export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  image: string;
  category: string;
  skinTags: string[];
  isPremium?: boolean;
  step?: number;
  stepName?: string;
}

export interface Ingredient {
  id: string;
  name: string;
  origin: string;
  description: string;
  benefits: string[];
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface QuizAnswer {
  step: number;
  question: string;
  answer: string | string[];
}

export interface QuizState {
  currentStep: number;
  answers: QuizAnswer[];
  email: string;
  isComplete: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export type SkinGoal = 'calm' | 'brighten' | 'hydrate';
export type SkinType = 'dry' | 'oily' | 'combination' | 'balanced';
export type RoutineTime = 'morning' | 'evening' | 'both';
export type BudgetRange = 'under75' | '75to150' | '150plus';
export type TexturePref = 'lightweight' | 'rich' | 'nopref';
export type ExtraPref = 'face' | 'facebody' | 'spftreat';
