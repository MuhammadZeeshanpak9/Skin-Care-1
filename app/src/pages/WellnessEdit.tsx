import { useRef, useEffect } from 'react';
import { Clock, Tag, ArrowRight, Leaf, BookOpen } from 'lucide-react';
import { Link } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import SectionHeader from '@/components/shared/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const articles = [
  {
    id: 1,
    title: 'The African Botanical Guide: Ingredients That Transform',
    excerpt: 'Discover the potent botanicals sourced from across Africa that form the foundation of effective skincare. From the hydrating properties of moringa to the calming effects of black seed.',
    image: '/images/ingredient-moringa.jpg',
    category: 'Ingredients',
    readTime: '5 min read',
    featured: true,
  },
  {
    id: 2,
    title: 'Understanding Your Skin Barrier: The Foundation of Healthy Skin',
    excerpt: 'Your skin barrier is your first line of defense. Learn how to protect, repair, and strengthen it with the right botanical ingredients.',
    image: '/images/product-serum.jpg',
    category: 'Skincare 101',
    readTime: '4 min read',
    featured: false,
  },
  {
    id: 3,
    title: 'Morning vs Evening Routines: What Your Skin Needs',
    excerpt: 'Your skin has different needs at different times of day. We break down the optimal AM and PM routines for every skin type.',
    image: '/images/product-nightcream.jpg',
    category: 'Rituals',
    readTime: '3 min read',
    featured: false,
  },
  {
    id: 4,
    title: 'The Power of Black Seed Oil in Modern Skincare',
    excerpt: 'Ancient Egyptian beauty secret meets contemporary science. Explore how Nigella sativa has been used for thousands of years.',
    image: '/images/ingredient-blackseed.jpg',
    category: 'Ingredients',
    readTime: '6 min read',
    featured: false,
  },
  {
    id: 5,
    title: 'From Farm to Face: Our Sourcing Journey',
    excerpt: 'How we partner with African farming communities to bring you the purest, most effective botanical ingredients.',
    image: '/images/ingredient-canola.jpg',
    category: 'Sustainability',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: 6,
    title: 'Building Your Perfect Evening Skincare Ritual',
    excerpt: 'A step-by-step guide to winding down with intention and giving your skin the overnight care it deserves.',
    image: '/images/product-cleanser.jpg',
    category: 'Rituals',
    readTime: '4 min read',
    featured: false,
  },
  {
    id: 7,
    title: 'Hibiscus: Nature\'s Answer to Radiant Skin',
    excerpt: 'Why this vibrant flower is called the "botox plant" and how it can transform your skincare routine.',
    image: '/images/ingredient-hibiscus.jpg',
    category: 'Ingredients',
    readTime: '5 min read',
    featured: false,
  },
  {
    id: 8,
    title: 'The Complete Guide to Face Oils',
    excerpt: 'Everything you need to know about incorporating facial oils into your routine for maximum glow.',
    image: '/images/product-oil.jpg',
    category: 'Skincare 101',
    readTime: '4 min read',
    featured: false,
  },
];

const categories = ['All', 'Ingredients', 'Rituals', 'Skincare 101', 'Sustainability'];

export default function WellnessEdit() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(gridRef.current!.querySelectorAll('.article-card'), {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
      });
    }, gridRef);
    return () => ctx.revert();
  }, []);

  const featured = articles.find((a) => a.featured);
  const regular = articles.filter((a) => !a.featured);

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10 pt-24 pb-16">
        <div className="px-6 lg:px-12">
          <SectionHeader
            label="Wellness Edit"
            title="Skincare wisdom from the source"
            subtitle="Expert advice, ingredient deep-dives, and ritual inspiration from African beauty traditions."
            className="mb-12"
          />

          {/* Featured Article */}
          {featured && (
            <Link
              to="#"
              className="group block max-w-5xl mx-auto mb-16"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center glass-card overflow-hidden">
                <div className="aspect-[4/3] md:aspect-auto md:h-full overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 md:p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="micro-label text-sage">{featured.category}</span>
                    <span className="text-xs text-taupe flex items-center gap-1">
                      <Clock className="w-3 h-3" strokeWidth={1.5} />
                      {featured.readTime}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl group-hover:text-sage transition-colors">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-taupe leading-relaxed">{featured.excerpt}</p>
                  <span className="inline-flex items-center gap-2 mt-6 text-sage font-medium text-sm group-hover:gap-3 transition-all">
                    Read article
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Categories */}
          <div className="flex items-center gap-2 mb-10 flex-wrap max-w-5xl mx-auto">
            <Tag className="w-4 h-4 text-taupe mr-1" strokeWidth={1.5} />
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-3 py-1.5 rounded-full text-xs bg-white/50 text-taupe hover:bg-sage hover:text-white transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Article Grid */}
          <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {regular.map((article) => (
              <Link
                key={article.id}
                to="#"
                className="article-card group"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl mb-4">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="micro-label text-sage text-[10px]">{article.category}</span>
                  <span className="text-[10px] text-taupe flex items-center gap-1">
                    <BookOpen className="w-3 h-3" strokeWidth={1.5} />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="font-serif text-xl group-hover:text-sage transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-taupe mt-2 leading-relaxed line-clamp-2">
                  {article.excerpt}
                </p>
              </Link>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="max-w-xl mx-auto mt-20 text-center">
            <Leaf className="w-8 h-8 text-sage mx-auto mb-4" strokeWidth={1.5} />
            <h2 className="font-serif text-2xl">Get the ritual in your inbox</h2>
            <p className="text-sm text-taupe mt-2 mb-6">
              Weekly skincare tips, new product announcements, and exclusive offers.
            </p>
            <div className="flex gap-2 max-w-sm mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 h-11 px-5 rounded-full border border-charcoal/15 bg-white/50 text-sm placeholder:text-taupe/50 focus:outline-none focus:border-sage/50"
              />
              <button className="h-11 px-6 rounded-full bg-sage text-white text-sm font-medium hover:bg-sage-deep transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
