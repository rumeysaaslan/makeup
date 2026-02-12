import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] bg-gradient-to-br from-pink-500 via-purple-500 to-pink-600 text-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 h-full relative z-10">
        <div className="flex flex-col justify-center min-h-[600px] md:min-h-[700px] max-w-3xl">
          <div className="animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              Make It
              <br />
              <span className="text-yellow-300">Happen</span>
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-white/90 leading-relaxed max-w-2xl">
              Discover the latest in makeup and beauty from Maybelline New York.
              Express yourself with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/category/eyes"
                className="inline-block bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 hover:text-purple-700 transition-all duration-300 shadow-2xl hover:shadow-yellow-300/50 text-center"
              >
                Shop Eyes
              </Link>

              <Link
                href="/category/lips"
                className="inline-block bg-black/30 backdrop-blur-sm text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-black/50 transition-all duration-300 border-2 border-white/50 hover:border-white text-center"
              >
                Shop Lips
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-3xl">✨</span>
                <span>New Arrivals</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-3xl">🎨</span>
                <span>Virtual Try-On</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-3xl">💝</span>
                <span>Best Sellers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z"
            fill="white"
            fillOpacity="0.1"
          />
        </svg>
      </div>
    </section>
  );
}
