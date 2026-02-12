import { CategoryConfig } from '@/types/product';

export const CATEGORIES: CategoryConfig[] = [
  {
    name: 'Eyes',
    slug: 'eyes',
    productTypes: ['mascara', 'eyeshadow', 'eyeliner'],
  },
  {
    name: 'Face',
    slug: 'face',
    productTypes: ['foundation', 'bronzer', 'blush'],
  },
  {
    name: 'Lips',
    slug: 'lips',
    productTypes: ['lipstick', 'lip_liner'],
  },
  {
    name: 'Nails',
    slug: 'nails',
    productTypes: ['nail_polish'],
  },
];

export const PRODUCT_TYPE_LABELS: Record<string, string> = {
  mascara: 'Mascara',
  eyeshadow: 'Eyeshadow',
  eyeliner: 'Eyeliner',
  foundation: 'Foundation',
  bronzer: 'Bronzer',
  blush: 'Blush',
  lipstick: 'Lipstick',
  lip_liner: 'Lip Liner',
  nail_polish: 'Nail Polish',
};
