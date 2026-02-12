import Link from 'next/link';

export default function TipsTrends() {
  const tips = [
    {
      title: 'Eye Makeup Tips',
      description: 'Master the perfect eye look with our expert tutorials',
      icon: '👁️',
      href: '/category/eyes',
      gradient: 'from-blue-500 to-purple-500',
    },
    {
      title: 'Face Makeup Tips',
      description: 'Get flawless skin with our foundation and contouring guides',
      icon: '✨',
      href: '/category/face',
      gradient: 'from-pink-500 to-orange-500',
    },
    {
      title: 'Lip Makeup Tips',
      description: 'Find the perfect lip color and application techniques',
      icon: '💋',
      href: '/category/lips',
      gradient: 'from-red-500 to-pink-500',
    },
  ];

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">Tips & Trends</h2>
          <p className="text-xl text-gray-300">
            Learn from the experts and stay ahead of beauty trends
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip) => (
            <Link
              key={tip.title}
              href={tip.href}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br p-8 hover:scale-105 transition-all duration-300"
              style={{
                background: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
              }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${tip.gradient} opacity-90`} />

              <div className="relative z-10">
                <div className="text-6xl mb-4">{tip.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{tip.title}</h3>
                <p className="text-white/90 mb-6">{tip.description}</p>
                <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full font-semibold group-hover:bg-white/30 transition-colors">
                  Learn More →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
