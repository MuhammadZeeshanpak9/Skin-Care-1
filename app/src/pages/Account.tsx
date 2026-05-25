import { Link } from 'react-router';
import {
  Package,
  Heart,
  Settings,
  ChevronRight,
  LogOut,
  Sparkles,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import { useStore } from '@/store';

export default function Account() {
  const { user, logout, wishlist } = useStore();

  const menuItems = [
    { icon: Package, label: 'Orders', desc: 'View order history', to: '#' },
    { icon: Heart, label: 'Wishlist', desc: `${wishlist.length} saved items`, to: '/products' },
    { icon: Sparkles, label: 'My Ritual', desc: 'View your personalized routine', to: '/results' },
    { icon: Settings, label: 'Settings', desc: 'Account preferences', to: '#' },
  ];

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10 pt-24 pb-16">
        <div className="px-6 lg:px-12">
          <div className="max-w-2xl mx-auto">
            {/* Profile Header */}
            <div className="text-center mb-10">
              <div className="w-20 h-20 mx-auto rounded-full bg-sage/10 flex items-center justify-center mb-4">
                <span className="font-serif text-2xl text-sage">
                  {user?.name?.charAt(0).toUpperCase() || 'G'}
                </span>
              </div>
              <h1 className="font-serif text-charcoal">
                {user?.name || 'Guest'}
              </h1>
              <p className="text-sm text-taupe mt-1">{user?.email || 'guest@example.com'}</p>
            </div>

            {/* Menu */}
            <div className="space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/40 border border-charcoal/5 hover:bg-white/70 hover:border-sage/20 transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-sage" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <span className="font-medium text-charcoal text-sm">{item.label}</span>
                    <p className="text-xs text-taupe">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-taupe group-hover:text-sage transition-colors" strokeWidth={1.5} />
                </Link>
              ))}
            </div>

            {/* Logout */}
            <button
              onClick={() => {
                logout();
                window.location.href = '/';
              }}
              className="flex items-center gap-4 p-4 rounded-xl border border-red-100 hover:bg-red-50/50 transition-all w-full mt-6 group"
            >
              <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center flex-shrink-0">
                <LogOut className="w-5 h-5 text-red-400" strokeWidth={1.5} />
              </div>
              <span className="font-medium text-red-400 text-sm">Sign out</span>
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
