import { fetchProductById, fetchAllProducts } from '@/lib/api';
import Image from 'next/image';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const products = await fetchAllProducts();
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;

  try {
    const product = await fetchProductById(parseInt(id));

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
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              quality={100}
              priority
              className="object-cover"
            />
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

            {product.price && (
              <p className="text-3xl font-bold mb-6">
                €{parseFloat(product.price).toFixed(2)}
              </p>
            )}

            {product.rating && (
              <div className="flex items-center gap-2 mb-6">
                <span className="text-yellow-500">★</span>
                <span className="font-semibold">{product.rating}</span>
              </div>
            )}

            {product.description && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Description</h2>
                <p className="text-gray-700">{product.description}</p>
              </div>
            )}

            {product.product_colors.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-4">
                  Available Shades ({product.product_colors.length})
                </h2>
                <div className="flex flex-wrap gap-3">
                  {product.product_colors.map((color, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-2"
                    >
                      <div
                        className="w-12 h-12 rounded-full border-2 border-gray-300"
                        style={{ backgroundColor: color.hex_value }}
                        title={color.colour_name}
                      />
                      <span className="text-xs text-gray-600">
                        {color.colour_name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button className="w-full md:w-auto bg-black text-white px-12 py-4 rounded-md font-semibold hover:bg-gray-800 transition-colors">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    notFound();
  }
}
