import { useParams, Link, useNavigate } from 'react-router';
import { ArrowLeft, Heart, ShoppingBag, Check, Star, Truck, RotateCcw } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import ProductCard from '@/components/shared/ProductCard';
import { getProductById, products } from '@/data/products';
import { useStore } from '@/store';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id || '');
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (imageRef.current) {
      gsap.from(imageRef.current, {
        scale: 1.05,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="relative min-h-screen">
        <BotanicalBackground />
        <Navbar />
        <main className="relative z-10 pt-32 pb-16 text-center">
          <h2 className="font-serif text-2xl text-taupe">Product not found</h2>
          <Link to="/products" className="text-sage text-sm mt-4 inline-block hover:underline">
            Browse all products
          </Link>
        </main>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10 pt-24 pb-16">
        <div className="px-6 lg:px-12">
          {/* Breadcrumb */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-taupe hover:text-sage transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back
          </button>

          {/* Product Detail */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 max-w-6xl mx-auto">
            {/* Image */}
            <div ref={imageRef} className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-cream-light">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.isPremium && (
                <span className="absolute top-4 left-4 micro-label bg-gold/90 text-white px-3 py-1 rounded-full">
                  Premium
                </span>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? 'bg-sage text-white'
                    : 'bg-white/80 backdrop-blur-sm text-charcoal/60 hover:text-sage'
                }`}
              >
                <Heart className="w-5 h-5" strokeWidth={1.5} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {product.skinTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] uppercase tracking-wider font-medium text-sage bg-sage/10 px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="font-serif text-charcoal">{product.name}</h1>
              <p className="text-sm text-taupe mt-1">{product.brand}</p>

              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" strokeWidth={0} />
                  ))}
                </div>
                <span className="text-xs text-taupe">(48 reviews)</span>
              </div>

              <p className="font-serif text-2xl text-sage mt-4">${product.price}</p>

              <p className="text-taupe leading-relaxed mt-6">{product.description}</p>

              {product.step && (
                <div className="mt-4 p-3 rounded-xl bg-sage/5 border border-sage/15">
                  <span className="micro-label text-sage">Step {product.step} — {product.stepName}</span>
                </div>
              )}

              {/* Quantity + Add to cart */}
              <div className="flex items-center gap-4 mt-8">
                <div className="flex items-center gap-3 border border-charcoal/15 rounded-full px-4 py-2.5">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-charcoal/60 hover:text-charcoal w-6 text-center"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium w-4 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-charcoal/60 hover:text-charcoal w-6 text-center"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className={`pill-button flex-1 text-sm ${
                    added ? 'bg-sage-deep text-white' : 'pill-button-primary'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4 mr-2" strokeWidth={2} />
                      Added to bag
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 mr-2" strokeWidth={1.5} />
                      Add to bag — ${(product.price * quantity).toFixed(2)}
                    </>
                  )}
                </button>
              </div>

              {/* Shipping info */}
              <div className="mt-8 space-y-3 pt-6 border-t border-charcoal/10">
                <div className="flex items-center gap-3 text-sm text-taupe">
                  <Truck className="w-4 h-4" strokeWidth={1.5} />
                  Free shipping on orders over $50
                </div>
                <div className="flex items-center gap-3 text-sm text-taupe">
                  <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                  30-day returns
                </div>
              </div>
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div className="mt-20 max-w-6xl mx-auto">
              <h2 className="font-serif text-2xl mb-8">You may also like</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} variant="compact" />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
