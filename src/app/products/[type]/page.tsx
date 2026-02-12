import { fetchProductsByType } from '@/lib/api';
import ProductGrid from '@/components/products/ProductGrid';
import { PRODUCT_TYPE_LABELS } from '@/config/categories';
import { ProductType } from '@/types/product';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ type: string }>;
}

export async function generateStaticParams() {
  return [
    { type: 'mascara' },
    { type: 'eyeshadow' },
    { type: 'eyeliner' },
    { type: 'foundation' },
    { type: 'bronzer' },
    { type: 'blush' },
    { type: 'lipstick' },
    { type: 'lip_liner' },
    { type: 'nail_polish' },
  ];
}

export default async function ProductTypePage({ params }: PageProps) {
  const { type } = await params;

  if (!PRODUCT_TYPE_LABELS[type]) {
    notFound();
  }

  const products = await fetchProductsByType(type as ProductType);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">{PRODUCT_TYPE_LABELS[type]}</h1>
      <ProductGrid products={products} />
    </div>
  );
}
