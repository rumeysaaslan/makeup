import { Product } from '@/types/product';
import Image from 'next/image';
import Link from 'next/link';

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  // Fix image URLs that start with //
  const getImageUrl = (url: string) => {
    if (url.startsWith('//')) {
      return `https:${url}`;
    }
    return url;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => {
            const imageUrl = getImageUrl(
              product.api_featured_image || product.image_link
            );
            return (
              <div
                key={product.id}
                className="relative h-[500px] group overflow-hidden rounded-lg"
              >
                <Image
                  src={imageUrl}
                  alt={product.name}
                  fill
                  quality={100}
                  priority
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />


              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white text-2xl font-bold mb-2">
                  {product.name}
                </h3>
                <Link
                  href={`/product/${product.id}`}
                  className="inline-block bg-white text-black px-6 py-2 rounded-md font-semibold hover:bg-gray-200 transition-colors w-fit"
                >
                  Discover
                </Link>
              </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
