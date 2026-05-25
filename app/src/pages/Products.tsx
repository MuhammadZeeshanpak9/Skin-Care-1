import { useState, useRef, useEffect } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import ProductCard from '@/components/shared/ProductCard';
import SectionHeader from '@/components/shared/SectionHeader';
import { products } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Cleanser', 'Toner', 'Serum', 'Moisturizer', 'Oil', 'Eye', 'Exfoliant', 'Night'];
const skinTypes = ['All Types', 'Dry', 'Oily', 'Combination', 'Sensitive', 'Aging', 'Dull'];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeSkinType, setActiveSkinType] = useState('All Types');
  const [showFilters, setShowFilters] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = products.filter((p) => {
    const catMatch = activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase();
    const typeMatch = activeSkinType === 'All Types' || p.skinTags.includes(activeSkinType);
    return catMatch && typeMatch;
  });

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(gridRef.current!.querySelectorAll('.product-grid-item'), {
        y: 40,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, gridRef);
    return () => ctx.revert();
  }, [activeCategory, activeSkinType]);

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10 pt-24 pb-16">
        <div className="px-6 lg:px-12">
          <SectionHeader
            label="The Collection"
            title="Botanical essentials"
            subtitle="Clean, effective skincare crafted from Africa's most potent botanical ingredients."
            className="mb-10"
          />

          {/* Filters */}
          <div className="flex items-center justify-between mb-8">
            <div className="hidden md:flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-sage text-white'
                      : 'bg-white/50 text-taupe hover:bg-white/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 text-sm text-taupe"
            >
              <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
              Filters
            </button>
            <span className="text-xs text-taupe">{filtered.length} products</span>
          </div>

          {/* Mobile filters */}
          {showFilters && (
            <div className="md:hidden mb-6 p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-charcoal/5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium">Category</span>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-4 h-4 text-taupe" strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                      activeCategory === cat
                        ? 'bg-sage text-white'
                        : 'bg-white/50 text-taupe'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-sm font-medium">Skin Type</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {skinTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setActiveSkinType(type)}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                      activeSkinType === type
                        ? 'bg-sage text-white'
                        : 'bg-white/50 text-taupe'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Skin type filter - desktop */}
          <div className="hidden md:flex items-center gap-2 mb-8 flex-wrap">
            <span className="text-xs text-taupe mr-2">For:</span>
            {skinTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveSkinType(type)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                  activeSkinType === type
                    ? 'bg-charcoal text-white'
                    : 'bg-white/30 text-taupe hover:bg-white/60'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-6">
            {filtered.map((product) => (
              <div key={product.id} className="product-grid-item">
                <ProductCard product={product} variant="compact" />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="font-serif text-xl text-taupe">No products match your filters</p>
              <button
                onClick={() => { setActiveCategory('All'); setActiveSkinType('All Types'); }}
                className="mt-4 text-sage text-sm hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
