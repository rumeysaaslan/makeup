import Link from 'next/link';

export default function VirtualStudio() {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">Virtual Beauty Studio</h2>
          <p className="text-xl text-white/90">
            Try before you buy with our virtual tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link
            href="/category/face"
            className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 border border-white/20"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">💄</div>
              <h3 className="text-2xl font-bold mb-2">Virtual Try On</h3>
              <p className="text-white/80">
                See how products look on you instantly
              </p>
              <div className="mt-6 inline-block bg-white text-purple-600 px-6 py-2 rounded-full font-semibold group-hover:scale-105 transition-transform">
                Try Now
              </div>
            </div>
          </Link>

          <Link
            href="/products/foundation"
            className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 border border-white/20"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold mb-2">Foundation Shade Finder</h3>
              <p className="text-white/80">
                Find your perfect foundation match
              </p>
              <div className="mt-6 inline-block bg-white text-pink-600 px-6 py-2 rounded-full font-semibold group-hover:scale-105 transition-transform">
                Find My Shade
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
