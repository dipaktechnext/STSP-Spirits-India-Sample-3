export type SpiritCategory = 'All' | 'Whisky' | 'Gin' | 'Rum' | 'Vodka' | 'Brandy' | 'Limited Edition';

export interface TastingProfile {
  nose: string[];
  palate: string[];
  finish: string[];
  intensity: number; // 1 - 5
  sweetness: number; // 1 - 5
  peatSmoke?: number; // 1 - 5
  spice: number; // 1 - 5
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: SpiritCategory;
  price: number;
  originalPrice?: number;
  abv: number; // e.g. 42.8%
  volume: string; // e.g. "750 ml"
  origin: string; // e.g. "Solan, Himachal Pradesh"
  caskType: string; // e.g. "Ex-Bourbon & Goan Port Pipes"
  distillationType: string; // e.g. "Hand-hammered Copper Pot Still"
  rating: number;
  reviewCount: number;
  awards: string[];
  tastingNotes: string[];
  tastingProfile: TastingProfile;
  description: string;
  masterDistillerNotes: string;
  botanicalsOrIngredients: string[];
  servingSuggestion: string;
  suggestedCocktail: {
    name: string;
    description: string;
  };
  image: string;
  secondaryImages: string[];
  badge?: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  inStock: boolean;
  batchNumber: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customEngraving?: string;
  giftWrap?: boolean;
}

export interface CocktailRecipe {
  id: string;
  name: string;
  spiritCategory: SpiritCategory;
  spiritUsed: string;
  difficulty: 'Easy' | 'Intermediate' | 'Master Craftsman';
  prepTime: string;
  glassware: string;
  garnish: string;
  image: string;
  ingredients: { amount: string; name: string }[];
  instructions: string[];
  flavourProfile: string;
}

export interface StateLegalInfo {
  state: string;
  minAge: number;
  deliveryAllowed: boolean;
  note: string;
}
