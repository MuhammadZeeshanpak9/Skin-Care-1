import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { ArrowLeft, CreditCard, Truck, Check } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import { useStore } from '@/store';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmation'>('shipping');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    country: 'United States',
  });

  if (cart.length === 0 && step !== 'confirmation') {
    return (
      <div className="relative min-h-screen">
        <BotanicalBackground />
        <Navbar />
        <main className="relative z-10 pt-32 pb-16 text-center">
          <h2 className="font-serif text-2xl text-taupe">Your bag is empty</h2>
          <Link to="/products" className="text-sage text-sm mt-4 inline-block hover:underline">
            Continue shopping
          </Link>
        </main>
      </div>
    );
  }

  const subtotal = cartTotal();
  const shipping = subtotal > 50 ? 0 : 8;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'shipping') {
      setStep('payment');
      window.scrollTo(0, 0);
    } else if (step === 'payment') {
      clearCart();
      setStep('confirmation');
      window.scrollTo(0, 0);
    }
  };

  if (step === 'confirmation') {
    return (
      <div className="relative min-h-screen">
        <BotanicalBackground />
        <Navbar />
        <main className="relative z-10 pt-32 pb-16">
          <div className="px-6 lg:px-12">
            <div className="glass-card max-w-md mx-auto text-center p-10">
              <div className="w-16 h-16 mx-auto rounded-full bg-sage/10 flex items-center justify-center mb-6">
                <Check className="w-8 h-8 text-sage" strokeWidth={1.5} />
              </div>
              <h2 className="font-serif text-charcoal">Order confirmed</h2>
              <p className="mt-3 text-taupe text-sm">
                Thank you for your order. We've sent a confirmation to your email.
              </p>
              <p className="mt-2 text-xs text-taupe">
                Your ritual will arrive within 5-7 business days.
              </p>
              <Link
                to="/products"
                className="pill-button pill-button-primary mt-8"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10 pt-24 pb-16">
        <div className="px-6 lg:px-12">
          <button
            onClick={() => step === 'payment' ? setStep('shipping') : navigate(-1)}
            className="flex items-center gap-2 text-sm text-taupe hover:text-sage transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            {step === 'payment' ? 'Back to shipping' : 'Back to bag'}
          </button>

          <div className="grid lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-6 mb-8">
                <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-sage' : 'text-charcoal'}`}>
                  <Truck className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Shipping</span>
                </div>
                <div className="flex-1 h-px bg-charcoal/10" />
                <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-sage' : 'text-taupe'}`}>
                  <CreditCard className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm font-medium">Payment</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {step === 'shipping' && (
                  <>
                    <div>
                      <label className="text-xs text-taupe mb-1.5 block">Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-taupe mb-1.5 block">First name</label>
                        <input
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-taupe mb-1.5 block">Last name</label>
                        <input
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-taupe mb-1.5 block">Address</label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                        placeholder="123 Main Street"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-1">
                        <label className="text-xs text-taupe mb-1.5 block">City</label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                        />
                      </div>
                      <div className="col-span-1">
                        <label className="text-xs text-taupe mb-1.5 block">ZIP</label>
                        <input
                          type="text"
                          required
                          value={formData.zip}
                          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                          className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                        />
                      </div>
                      <div className="col-span-1">
                        <label className="text-xs text-taupe mb-1.5 block">Country</label>
                        <select
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                        >
                          <option>United States</option>
                          <option>Canada</option>
                          <option>United Kingdom</option>
                          <option>Australia</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                {step === 'payment' && (
                  <>
                    <div>
                      <label className="text-xs text-taupe mb-1.5 block">Card number</label>
                      <input
                        type="text"
                        required
                        className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                        placeholder="4242 4242 4242 4242"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs text-taupe mb-1.5 block">Expiry</label>
                        <input
                          type="text"
                          required
                          className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                          placeholder="MM / YY"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-taupe mb-1.5 block">CVC</label>
                        <input
                          type="text"
                          required
                          className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                          placeholder="123"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-taupe mb-1.5 block">Name on card</label>
                      <input
                        type="text"
                        required
                        className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                      />
                    </div>
                  </>
                )}

                <button type="submit" className="pill-button pill-button-primary w-full mt-4">
                  {step === 'shipping' ? 'Continue to payment' : 'Place order'}
                </button>
              </form>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 sticky top-24">
                <h3 className="font-serif text-lg mb-4">Order summary</h3>
                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{item.product.name}</p>
                        <p className="text-xs text-taupe">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 pt-4 border-t border-charcoal/10">
                  <div className="flex justify-between text-sm">
                    <span className="text-taupe">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-taupe">Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between font-medium pt-2 border-t border-charcoal/10">
                    <span>Total</span>
                    <span className="font-serif text-lg">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
