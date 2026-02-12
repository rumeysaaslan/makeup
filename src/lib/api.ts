import { Product, ProductType } from '@/types/product';
import { API_CONFIG, CACHE_CONFIG } from '@/config/api';

export async function fetchAllProducts(): Promise<Product[]> {
  const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}?brand=${API_CONFIG.BRAND}`;

  const response = await fetch(url, {
    next: { revalidate: CACHE_CONFIG.REVALIDATE },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchProductsByType(type: ProductType): Promise<Product[]> {
  const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PRODUCTS}?brand=${API_CONFIG.BRAND}&product_type=${type}`;

  const response = await fetch(url, {
    next: { revalidate: CACHE_CONFIG.REVALIDATE },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.statusText}`);
  }

  return response.json();
}

export async function fetchProductById(id: number): Promise<Product> {
  const url = `${API_CONFIG.BASE_URL}/products/${id}.json`;

  const response = await fetch(url, {
    next: { revalidate: CACHE_CONFIG.REVALIDATE },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch product: ${response.statusText}`);
  }

  return response.json();
}

export function getBestsellers(products: Product[]): Product[] {
  return products
    .filter((p) => p.rating !== null && p.rating >= 4.0)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 12);
}

export function getFeaturedProducts(products: Product[]): Product[] {
  return products
    .filter((p) => p.image_link && p.image_link !== '')
    .slice(0, 3);
}
