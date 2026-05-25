import { Link } from 'react-router';
import { Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-sage-wash">
      {/* Botanical decoration */}
      <div className="absolute bottom-0 left-0 w-48 h-64 opacity-10 pointer-events-none overflow-hidden">
        <img
          src="/images/leaf-left.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ transform: 'rotate(-15deg) translate(-20%, 20%)' }}
        />
      </div>
      <div className="absolute bottom-0 right-0 w-40 h-48 opacity-10 pointer-events-none overflow-hidden">
        <img
          src="/images/leaf-right.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ transform: 'rotate(15deg) translate(20%, 20%)' }}
        />
      </div>

      <div className="relative w-full px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-serif text-3xl font-semibold text-charcoal">
              Aïa
            </Link>
            <p className="mt-4 text-sm text-taupe leading-relaxed max-w-xs">
              Skin, simplified. Clean botanicals, personalized routines, rooted in African heritage.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-charcoal/15 flex items-center justify-center text-charcoal/60 hover:text-sage hover:border-sage transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-charcoal/15 flex items-center justify-center text-charcoal/60 hover:text-sage hover:border-sage transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-charcoal/15 flex items-center justify-center text-charcoal/60 hover:text-sage hover:border-sage transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="micro-label mb-6">Shop</h4>
            <ul className="space-y-3">
              {['All Products', 'Cleansers', 'Serums', 'Moisturizers', 'Sets'].map((item) => (
                <li key={item}>
                  <Link
                    to="/products"
                    className="text-sm text-taupe hover:text-sage transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="micro-label mb-6">Company</h4>
            <ul className="space-y-3">
              {['Our Story', 'Ingredients', 'Journal', 'Shipping', 'Returns'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Our Story' ? '/wellness-edit' : item === 'Ingredients' ? '/products' : item === 'Journal' ? '/wellness-edit' : '#'}
                    className="text-sm text-taupe hover:text-sage transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="micro-label mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-taupe mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-sm text-taupe">hello@aiaskincare.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-taupe mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-sm text-taupe">+1 (555) 234-5678</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-taupe mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span className="text-sm text-taupe">Mon–Fri 9am–5pm EST</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <p className="text-sm text-taupe mb-3">Get the ritual in your inbox.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 h-10 px-4 rounded-full border border-charcoal/15 bg-white/50 text-sm placeholder:text-taupe/50 focus:outline-none focus:border-sage/50 transition-colors"
                />
                <button className="h-10 px-5 rounded-full bg-sage text-white text-sm font-medium hover:bg-sage-deep transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-charcoal/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-taupe/60">
            © 2024 Aïa Skincare. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="#" className="text-xs text-taupe/60 hover:text-taupe transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-xs text-taupe/60 hover:text-taupe transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
