export type DietType = 'veg' | 'non-veg' | 'vegan' | 'egg';

export interface VariantGroup {
  id: string;
  name: string; // e.g., "Size", "Crust"
  required: boolean;
  options: {
    id: string;
    name: string;
    priceAdjustment: number;
  }[];
}

export interface AddonGroup {
  id: string;
  name: string; // e.g., "Extra Toppings"
  minSelections: number;
  maxSelections: number;
  options: {
    id: string;
    name: string;
    price: number;
  }[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  dietType: DietType;
  categoryId: string;
  isBestseller: boolean;
  isAvailable: boolean;
  isRecommended: boolean;
  tags?: string[]; // e.g., "Spicy", "Chef's Special"
  variants?: VariantGroup[];
  addons?: AddonGroup[];
}

export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface CartItem extends MenuItem {
  cartId: string;
  quantity: number;
  selectedVariants?: Record<string, string>;
  selectedAddons?: string[];
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  tax: number;
  total: number;
  date: string;
  status: 'pending' | 'preparing' | 'ready' | 'delivered';
  promoCode?: string | null;
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  logo: string;
  coverImage: string;
  address: string;
  phone: string;
  currency: string;
  currencySymbol: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
  };
  taxRate: number; // e.g., 5 for 5% GST
}
