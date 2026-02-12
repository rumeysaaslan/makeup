import Link from 'next/link';
import Image from 'next/image';
import { CATEGORIES } from '@/config/categories';

export default function CategoryShowcase() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group relative overflow-hidden rounded-lg aspect-square bg-gradient-to-br from-pink-50 to-purple-50 hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {category.productTypes.length} Categories
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
