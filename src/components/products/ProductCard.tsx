import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // Fix image URLs that start with //
  const getImageUrl = (url: string) => {
    if (url.startsWith('//')) {
      return `https:${url}`;
    }
    return url;
  };

  const imageUrl = getImageUrl(
    product.api_featured_image || product.image_link
  );

  return (
    <Link href={`/product/${product.id}`} className="group block h-full">
      <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
        <div className="relative aspect-square bg-gray-100">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            quality={100}
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div className="p-4 flex flex-col flex-grow">
          <div className="flex-grow">
            <h3 className="font-semibold text-sm line-clamp-2 mb-2 min-h-[2.5rem]">
              {product.name}
            </h3>

            {product.product_colors.length > 0 && (
              <p className="text-xs text-gray-600 mb-2">
                {product.product_colors.length} Shades
              </p>
            )}

            {product.price && (
              <p className="font-bold text-lg mb-3">
                €{parseFloat(product.price).toFixed(2)}
              </p>
            )}
          </div>

          <button className="w-full bg-black text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors mt-auto">
            Shop Now
          </button>
        </div>
      </div>
    </Link>
  );
}
