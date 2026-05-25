import { Link } from 'react-router';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '@/store';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | 'routine';
}

export default function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  if (variant === 'routine') {
    return (
      <div className="product-card flex flex-col sm:flex-row gap-5 p-5">
        <Link
          to={`/products/${product.id}`}
          className="relative w-full sm:w-36 h-36 flex-shrink-0 overflow-hidden rounded-xl bg-cream-light"
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-image w-full h-full object-cover"
          />
        </Link>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="micro-label text-sage">{product.stepName}</span>
                <h3 className="font-serif text-xl mt-1">{product.name}</h3>
              </div>
              <span className="font-serif text-lg text-sage">${product.price}</span>
            </div>
            <p className="text-sm text-taupe mt-2 leading-relaxed">{product.description}</p>
          </div>
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={() => addToCart(product)}
              className="pill-button pill-button-primary text-sm py-2.5 px-5"
            >
              <ShoppingBag className="w-4 h-4 mr-2" strokeWidth={1.5} />
              Add to bag
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                isWishlisted
                  ? 'border-sage bg-sage/10 text-sage'
                  : 'border-charcoal/15 text-charcoal/50 hover:border-sage hover:text-sage'
              }`}
              aria-label="Add to wishlist"
            >
              <Heart className="w-4 h-4" strokeWidth={1.5} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <Link
        to={`/products/${product.id}`}
        className="group block"
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-cream-light mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.isPremium && (
            <span className="absolute top-3 left-3 micro-label bg-gold/90 text-white px-2.5 py-1 rounded-full text-[10px]">
              Premium
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? 'text-sage fill-sage' : 'text-charcoal/60'}`}
              strokeWidth={1.5}
            />
          </button>
        </div>
        <h3 className="font-serif text-lg group-hover:text-sage transition-colors">{product.name}</h3>
        <p className="text-sm text-taupe mt-0.5">{product.brand}</p>
        <p className="text-sm font-medium mt-1">${product.price}</p>
      </Link>
    );
  }

  return (
    <div className="product-card group">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-cream-light">
          <img
            src={product.image}
            alt={product.name}
            className="product-image w-full h-full object-cover"
          />
          {product.isPremium && (
            <span className="absolute top-3 left-3 micro-label bg-gold/90 text-white px-2.5 py-1 rounded-full text-[10px]">
              Premium
            </span>
          )}
        </div>
      </Link>
      <div className="p-5">
        <div className="flex flex-wrap gap-1.5 mb-2">
          {product.skinTags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase tracking-wider font-medium text-sage bg-sage/10 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-serif text-xl">{product.name}</h3>
        <p className="text-sm text-taupe mt-1">{product.brand}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="font-serif text-lg">${product.price}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleWishlist(product.id)}
              className="w-9 h-9 rounded-full border border-charcoal/15 flex items-center justify-center text-charcoal/50 hover:border-sage hover:text-sage transition-colors"
            >
              <Heart className="w-4 h-4" strokeWidth={1.5} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={() => addToCart(product)}
              className="pill-button pill-button-primary text-xs py-2 px-4"
            >
              <ShoppingBag className="w-3.5 h-3.5 mr-1.5" strokeWidth={1.5} />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
