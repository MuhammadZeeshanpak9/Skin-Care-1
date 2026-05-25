import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '@/store';

export default function Navbar() {
  const location = useLocation();
  const { cartCount, isCartOpen, setCartOpen, isMobileMenuOpen, setMobileMenuOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, setMobileMenuOpen]);

  const navLinks = [
    { to: '/products', label: 'Shop' },
    { to: '/assessment', label: 'Quiz' },
    { to: '/wellness-edit', label: 'Journal' },
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? 'bg-cream/80 backdrop-blur-xl shadow-glass'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="font-serif text-2xl lg:text-3xl font-semibold text-charcoal tracking-tight hover:opacity-70 transition-opacity"
            >
              Aïa
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 lg:gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-sans text-sm font-medium tracking-wide transition-colors hover:text-sage ${
                    location.pathname === link.to ? 'text-sage' : 'text-charcoal/80'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setCartOpen(!isCartOpen)}
                className="relative flex items-center gap-2 text-charcoal/80 hover:text-sage transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                <span className="hidden sm:inline font-sans text-sm font-medium">
                  ({cartCount()})
                </span>
                {cartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-sage text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                    {cartCount()}
                  </span>
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-charcoal/80 hover:text-sage transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" strokeWidth={1.5} />
                ) : (
                  <Menu className="w-6 h-6" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-cream/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="font-serif text-3xl text-charcoal hover:text-sage transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/account"
              className="font-serif text-3xl text-charcoal hover:text-sage transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Account
            </Link>
          </div>
        </div>
      )}

      {/* Cart Slide-over */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-charcoal/20 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-cream shadow-2xl overflow-y-auto">
            <div className="p-6 lg:p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-2xl">Your Bag</h2>
                <button
                  onClick={() => setCartOpen(false)}
                  className="text-charcoal/60 hover:text-charcoal transition-colors"
                >
                  <X className="w-6 h-6" strokeWidth={1.5} />
                </button>
              </div>
              <CartContents />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CartContents() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <ShoppingBag className="w-12 h-12 text-taupe/40 mb-4" strokeWidth={1} />
        <p className="font-serif text-xl text-taupe mb-2">Your bag is empty</p>
        <p className="text-sm text-taupe/70">Add products to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {cart.map((item) => (
        <div key={item.product.id} className="flex gap-4 pb-6 border-b border-charcoal/10">
          <img
            src={item.product.image}
            alt={item.product.name}
            className="w-20 h-20 object-cover rounded-xl"
          />
          <div className="flex-1">
            <h3 className="font-serif text-lg">{item.product.name}</h3>
            <p className="text-sm text-taupe">${item.product.price}</p>
            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                className="w-7 h-7 rounded-full border border-charcoal/20 flex items-center justify-center text-sm hover:bg-charcoal/5 transition-colors"
              >
                -
              </button>
              <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                className="w-7 h-7 rounded-full border border-charcoal/20 flex items-center justify-center text-sm hover:bg-charcoal/5 transition-colors"
              >
                +
              </button>
              <button
                onClick={() => removeFromCart(item.product.id)}
                className="ml-auto text-xs text-taupe hover:text-red-500 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      <div className="pt-4">
        <div className="flex justify-between items-center mb-6">
          <span className="font-sans text-sm text-taupe">Subtotal</span>
          <span className="font-serif text-xl">${cartTotal().toFixed(2)}</span>
        </div>
        <Link
          to="/checkout"
          onClick={() => useStore.getState().setCartOpen(false)}
          className="pill-button pill-button-primary w-full text-center"
        >
          Proceed to Checkout
        </Link>
        <button
          onClick={clearCart}
          className="w-full text-center text-sm text-taupe hover:text-charcoal transition-colors mt-4"
        >
          Clear bag
        </button>
      </div>
    </div>
  );
}
