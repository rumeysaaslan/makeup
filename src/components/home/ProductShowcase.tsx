import { Product } from '@/types/product';
import Image from 'next/image';
import Link from 'next/link';

interface ProductShowcaseProps {
  product: Product;
  reverse?: boolean;
}

export default function ProductShowcase({
  product,
  reverse = false,
}: ProductShowcaseProps) {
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
    <section className="py-16 bg-gradient-to-br from-gray-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
            reverse ? 'md:flex-row-reverse' : ''
          }`}
        >
          {/* Image Side */}
          <div
            className={`relative h-[500px] rounded-2xl overflow-hidden shadow-2xl ${
              reverse ? 'md:order-2' : ''
            }`}
          >
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              quality={100}
              priority
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Content Side */}
          <div className={reverse ? 'md:order-1' : ''}>
            <div className="max-w-xl">
              <h2 className="text-5xl font-bold mb-6 leading-tight">
                {product.name}
              </h2>

              {product.description && (
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  {product.description.substring(0, 200)}
                  {product.description.length > 200 ? '...' : ''}
                </p>
              )}

              {product.product_colors.length > 0 && (
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-600 mb-3">
                    Available in {product.product_colors.length} Shades
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {product.product_colors.slice(0, 10).map((color, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded-full border-2 border-white shadow-md hover:scale-110 transition-transform"
                        style={{ backgroundColor: color.hex_value }}
                        title={color.colour_name}
                      />
                    ))}
                    {product.product_colors.length > 10 && (
                      <div className="w-8 h-8 rounded-full border-2 border-gray-300 flex items-center justify-center text-xs font-semibold text-gray-600">
                        +{product.product_colors.length - 10}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {product.price && (
                <p className="text-3xl font-bold mb-8">
                  €{parseFloat(product.price).toFixed(2)}
                </p>
              )}

              <Link
                href={`/product/${product.id}`}
                className="inline-block bg-black text-white px-10 py-4 rounded-full font-semibold hover:bg-pink-600 transition-colors shadow-lg hover:shadow-xl"
              >
                Discover Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
