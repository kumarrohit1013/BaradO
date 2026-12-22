export type ProductKind = 'bar' | 'powder';

export type PlanType = 'once' | 'sub';

export type ActiveView = 'detail' | 'storefront';

export type CatalogFilter = 'all' | 'bar' | 'powder';

export interface FlavorMeter {
  label: string;
  note: string;
  score: number;
}

export interface Product {
  id: string;
  kind: ProductKind;
  shortLabel: string;
  category: string;
  name: string;
  price: number;
  protein: string;
  kcal: string;
  fiber: string;
  sugar: string;
  serving: string;
  badge: string;
  image: string;
  fallbackTint: string;
  desc: string;
  ingredients: string;
  tags: string[];
  meters: FlavorMeter[];
  arc: string;
  pairing: string;
  mood: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  plan: PlanType;
  planLabel: string;
  unitPrice: number;
  basePrice: number;
  qty: number;
}

export interface OrderReceipt {
  orderNumber: string;
  itemCount: number;
  subtotal: number;
  savings: number;
  placedAt: string;
}
