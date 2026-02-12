import { NavItem } from '@/types/navigation';

export const MAIN_NAVIGATION: NavItem[] = [
  {
    label: 'Eyes',
    href: '/category/eyes',
    subcategories: [
      { label: 'Mascara', href: '/products/mascara', productType: 'mascara' },
      { label: 'Eyeshadow', href: '/products/eyeshadow', productType: 'eyeshadow' },
      { label: 'Eyeliner', href: '/products/eyeliner', productType: 'eyeliner' },
    ],
  },
  {
    label: 'Face',
    href: '/category/face',
    subcategories: [
      { label: 'Foundation', href: '/products/foundation', productType: 'foundation' },
      { label: 'Bronzer', href: '/products/bronzer', productType: 'bronzer' },
      { label: 'Blush', href: '/products/blush', productType: 'blush' },
    ],
  },
  {
    label: 'Lips',
    href: '/category/lips',
    subcategories: [
      { label: 'Lipstick', href: '/products/lipstick', productType: 'lipstick' },
      { label: 'Lip Liner', href: '/products/lip_liner', productType: 'lip_liner' },
    ],
  },
  {
    label: 'Nails',
    href: '/category/nails',
    subcategories: [
      { label: 'Nail Polish', href: '/products/nail_polish', productType: 'nail_polish' },
    ],
  },
];
