import { Link } from 'react-router';
import {
  LayoutDashboard,
  Package,
  Users,
  BarChart3,
  Settings,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BotanicalBackground from '@/components/layout/BotanicalBackground';

// Admin dashboard - placeholder architecture for future implementation
export default function Admin() {
  const stats = [
    { label: 'Total Orders', value: '128', change: '+12%', positive: true },
    { label: 'Revenue', value: '$4,280', change: '+8%', positive: true },
    { label: 'Customers', value: '86', change: '+24%', positive: true },
    { label: 'Products', value: '8', change: '0%', positive: true },
  ];

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', desc: 'Overview & analytics', to: '#' },
    { icon: Package, label: 'Products', desc: 'Manage inventory', to: '#' },
    { icon: Users, label: 'Customers', desc: 'View customer list', to: '#' },
    { icon: BarChart3, label: 'Orders', desc: 'Process & fulfill', to: '#' },
    { icon: Settings, label: 'Settings', desc: 'Store configuration', to: '#' },
  ];

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10 pt-24 pb-16">
        <div className="px-6 lg:px-12">
          <div className="max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle className="w-5 h-5 text-gold" strokeWidth={1.5} />
              <span className="micro-label text-gold">Admin Preview</span>
            </div>
            <h1 className="font-serif text-charcoal mb-2">Admin Dashboard</h1>
            <p className="text-sm text-taupe mb-10">
              This is a frontend placeholder. Backend integration with Supabase will enable full admin functionality.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card p-5 text-center"
                >
                  <p className="font-serif text-2xl text-charcoal">{stat.value}</p>
                  <p className="text-xs text-taupe mt-1">{stat.label}</p>
                  <span className="text-[10px] text-sage font-medium mt-1 inline-block">
                    {stat.change} this month
                  </span>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <h2 className="font-serif text-xl mb-4">Quick Actions</h2>
            <div className="space-y-2 mb-10">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => e.preventDefault()}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/40 border border-charcoal/5 hover:bg-white/70 transition-all group cursor-default opacity-70"
                >
                  <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-sage" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <span className="font-medium text-charcoal text-sm">{item.label}</span>
                    <p className="text-xs text-taupe">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-taupe" strokeWidth={1.5} />
                </Link>
              ))}
            </div>

            {/* Architecture Note */}
            <div className="glass-card p-6 border-l-4 border-l-sage">
              <h3 className="font-serif text-lg mb-2">Future Architecture</h3>
              <p className="text-sm text-taupe leading-relaxed">
                This admin panel will be powered by Supabase with role-based access control.
                Planned features include: product CRUD, order management, customer analytics,
                inventory tracking, consultation scheduling, bundle management, and promotional tools.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
