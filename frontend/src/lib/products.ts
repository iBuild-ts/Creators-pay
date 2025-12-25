'use client'

export type ProductStatus = 'draft' | 'published';

export type DemoProduct = {
  id: string;
  name: string;
  priceCents: number;
  currency: 'USD';
  status: ProductStatus;
  createdAt: string;
};

const STORAGE_KEY = 'creatorpay_demo_products_v1';

function safeParse(raw: string | null): DemoProduct[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as DemoProduct[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function getDemoProducts(): DemoProduct[] {
  if (typeof window === 'undefined') return [];
  return safeParse(window.localStorage.getItem(STORAGE_KEY));
}

export function saveDemoProducts(products: DemoProduct[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function addDemoProduct(input: Omit<DemoProduct, 'id' | 'createdAt'>): DemoProduct {
  const product: DemoProduct = {
    ...input,
    id: `prod_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`,
    createdAt: new Date().toISOString(),
  };

  const current = getDemoProducts();
  saveDemoProducts([product, ...current]);
  return product;
}

export function formatMoney(cents: number, currency: 'USD' = 'USD') {
  const value = cents / 100;
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}
