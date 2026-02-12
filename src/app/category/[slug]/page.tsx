import { fetchAllProducts } from '@/lib/api';
import ProductGrid from '@/components/products/ProductGrid';
import { CATEGORIES } from '@/config/categories';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const allProducts = await fetchAllProducts();
  const products = allProducts.filter((product) =>
    category.productTypes.includes(product.product_type as any)
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">{category.name}</h1>
      <ProductGrid products={products} />
    </div>
  );
}
