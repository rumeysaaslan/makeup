export const API_CONFIG = {
  BASE_URL: 'http://makeup-api.herokuapp.com/api/v1',
  BRAND: 'maybelline',
  ENDPOINTS: {
    PRODUCTS: '/products.json',
  },
} as const;

export const CACHE_CONFIG = {
  REVALIDATE: 3600, // 1 hour
} as const;
