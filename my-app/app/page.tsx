import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-16">

      {/* 🌟 HERO SECTION: International Ethiopian Intro */}
      <section className="bg-gradient-to-r from-[#1F3864] to-blue-900 text-white p-8 md:p-12 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-6 max-w-xl">
          <span className="bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Premium Quality
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Bringing Ethiopia’s Finest to the Global Stage
          </h2>
          <p className="text-blue-100 text-base md:text-lg leading-relaxed">
            From the birthplace of coffee to world-renowned handwoven textiles. Experience authentic Ethiopian heritage delivered straight to your doorstep anywhere in the world.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/products" className="bg-yellow-500 text-gray-900 px-8 py-3 rounded-xl font-bold hover:bg-yellow-400 transition transform hover:-translate-y-0.5 shadow-lg">
              Explore Marketplace
            </Link>
            <Link href="/contact" className="border-2 border-white/30 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-medium hover:bg-white/20 transition">
              Bulk Export Inquiries
            </Link>
          </div>
        </div>

        {/* Decorative Visual Element aligned with image_7453e3.png layout */}
        <div className="w-full md:w-5/12 h-64 md:h-80 bg-white/10 rounded-xl border border-white/20 flex flex-col items-center justify-center p-6 text-center backdrop-blur-md">
          <span className="text-5xl mb-4">🌍☕✨</span>
          <h4 className="font-bold text-xl mb-1">100% Organic & Certified</h4>
          <p className="text-sm text-blue-200">Directly sourced from local farmers and artisans across Ethiopia.</p>
        </div>
      </section>

      {/* 🌍 INTERNATIONAL EXPORT HIGHLIGHTS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-3">
          <div className="text-3xl">✈️</div>
          <h3 className="font-bold text-lg text-[#1F3864]">Worldwide Shipping</h3>
          <p className="text-gray-600 text-sm">Efficient air cargo and logistics networks serving North America, Europe, and Asia.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-3">
          <div className="text-3xl">🤝</div>
          <h3 className="font-bold text-lg text-[#1F3864]">Fair Trade Standards</h3>
          <p className="text-gray-600 text-sm">We ensure our local farmers and weavers get paid premium wages for their incredible craft.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-3">
          <div className="text-3xl">🔒</div>
          <h3 className="font-bold text-lg text-[#1F3864]">Secure Payments</h3>
          <p className="text-gray-600 text-sm">Shop confidently using trusted global payment systems and local transaction choices.</p>
        </div>
      </section>

      {/* ℹ️ ABOUT THE HERITAGE SECTION */}
      <section className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-[#1F3864]">Our Global Mission</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Merkato Store connects rich cultural history with modern international e-commerce. We specialized in delivering premium grade Sidamo and Yirgacheffe coffee, hand-loomed traditional Habesha apparel, and organic spices directly from source[cite: 1].
          </p>
          <div className="pt-2">
            <h4 className="font-bold text-gray-800 text-sm mb-2">Export Categories:</h4>
            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-lg font-medium">☕ Specialty Coffee</span>
              <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-lg font-medium">👗 Cultural Wear</span>
              <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-lg font-medium">🌶️ Gourmet Spices</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-200 space-y-4">
          <h4 className="font-bold text-gray-800">Quick Purchase Guide</h4>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex gap-3">
              <span className="bg-[#1F3864] text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</span>
              <span>Go to the <strong>Products</strong> tab to filter by your preferred Ethiopian item category[cite: 1].</span>
            </li>
            <li className="flex gap-3">
              <span className="bg-[#1F3864] text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</span>
              <span>Click <strong>Add to Cart</strong> to add items safely to your live export basket[cite: 1].</span>
            </li>
            <li className="flex gap-3">
              <span className="bg-[#1F3864] text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <span>Head over to <strong>Contact</strong> to submit dynamic shipping requests or wholesale documentation[cite: 1].</span>
            </li>
          </ul>
        </div>
      </section>

    </div>
  );
}