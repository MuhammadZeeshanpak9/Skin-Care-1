import { useState } from 'react';
import { Link } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import BotanicalBackground from '@/components/layout/BotanicalBackground';
import { useStore } from '@/store';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { login } = useStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
    // Redirect would happen here with real auth
    window.location.href = '/account';
  };

  return (
    <div className="relative min-h-screen">
      <BotanicalBackground />
      <Navbar />

      <main className="relative z-10 min-h-screen flex items-center justify-center px-6 py-24">
        <div className="glass-card w-full max-w-md p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="font-serif text-charcoal">
              {isLogin ? 'Welcome back' : 'Join Aïa'}
            </h1>
            <p className="text-sm text-taupe mt-2">
              {isLogin
                ? 'Sign in to access your ritual and orders'
                : 'Create an account to save your personalized routine'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="text-xs text-taupe mb-1.5 block">Full name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                  placeholder="Sarah Mitchell"
                />
              </div>
            )}

            <div>
              <label className="text-xs text-taupe mb-1.5 block">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 px-4 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="text-xs text-taupe mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-12 px-4 pr-12 rounded-xl border border-charcoal/15 bg-white/50 text-sm focus:outline-none focus:border-sage/50"
                  placeholder="Min 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-taupe hover:text-charcoal transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={1.5} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>

            <button type="submit" className="pill-button pill-button-primary w-full mt-2">
              {isLogin ? 'Sign in' : 'Create account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-sage hover:underline"
            >
              {isLogin
                ? "Don't have an account? Join Aïa"
                : 'Already have an account? Sign in'}
            </button>
          </div>

          {isLogin && (
            <div className="mt-4 text-center">
              <Link to="#" className="text-xs text-taupe hover:text-sage transition-colors">
                Forgot password?
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
