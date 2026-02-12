import {
  fetchAllProducts,
  getBestsellers,
  getFeaturedProducts,
} from '@/lib/api';
import HeroSection from '@/components/home/HeroSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import ProductCarousel from '@/components/products/ProductCarousel';
import ProductShowcase from '@/components/home/ProductShowcase';
import CategoryShowcase from '@/components/home/CategoryShowcase';
import VirtualStudio from '@/components/home/VirtualStudio';
import TipsTrends from '@/components/home/TipsTrends';
import ProductGrid from '@/components/products/ProductGrid';

export default async function HomePage() {
  const products = await fetchAllProducts();
  const bestsellers = getBestsellers(products);
  const featured = getFeaturedProducts(products);

  // Get specific product types for showcases
  const mascaras = products.filter((p) => p.product_type === 'mascara');
  const foundations = products.filter((p) => p.product_type === 'foundation');
  const lipsticks = products.filter((p) => p.product_type === 'lipstick');

  // Get top products for showcases
  const showcaseProducts = [
    mascaras[0],
    foundations[0],
    lipsticks[0],
  ].filter(Boolean);

  return (
    <>
      {/* 1. Hero Section - Eye-catching gradient with CTAs */}
      <HeroSection />

      {/* 2. Category Showcase - Quick navigation */}
      <CategoryShowcase />

      {/* 3. Featured Products Grid - Top 3 products */}
      {featured.length > 0 && <FeaturedProducts products={featured} />}

      {/* 4. Product Showcases - Individual product highlights */}
      {showcaseProducts.map((product, index) => (
        <ProductShowcase
          key={product.id}
          product={product}
          reverse={index % 2 === 1}
        />
      ))}

      {/* 5. Bestsellers Section */}
      {bestsellers.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-bold mb-4">
                Bestsellers
              </h2>
              <p className="text-xl text-gray-600">
                Our most loved products by beauty enthusiasts
              </p>
            </div>
            <ProductCarousel products={bestsellers} title="" />
          </div>
        </section>
      )}

      {/* 6. Virtual Beauty Studio */}
      <VirtualStudio />

      {/* 7. Tips & Trends Section */}
      <TipsTrends />

      {/* 8. All Bestsellers Grid */}
      {bestsellers.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Shop All Bestsellers
              </h2>
              <p className="text-lg text-gray-600">
                Discover why these products are customer favorites
              </p>
            </div>
            <ProductGrid products={bestsellers.slice(0, 8)} />
            <div className="text-center mt-12">
              <a
                href="/category/eyes"
                className="inline-block bg-black text-white px-12 py-4 rounded-full font-bold hover:bg-pink-600 transition-colors shadow-lg"
              >
                View All Products
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 9. Make Up Make Change - Brand Values */}
      <section className="py-20 bg-gradient-to-br from-purple-900 to-pink-900 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-bold mb-6">Make Up, Make Change</h2>
            <p className="text-xl mb-8 text-white/90 leading-relaxed">
              At Maybelline, we believe in the power of makeup to express
              yourself and make a positive impact. Join us in creating a more
              inclusive and sustainable beauty future.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl mb-3">🌍</div>
                <h3 className="text-xl font-bold mb-2">Conscious Together</h3>
                <p className="text-white/80 text-sm">
                  Committed to sustainable practices and reducing our
                  environmental footprint
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl mb-3">💪</div>
                <h3 className="text-xl font-bold mb-2">Brave Together</h3>
                <p className="text-white/80 text-sm">
                  Standing up against discrimination and supporting diversity
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl mb-3">❤️</div>
                <h3 className="text-xl font-bold mb-2">Together We Rise</h3>
                <p className="text-white/80 text-sm">
                  Empowering communities and creating positive change together
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
