import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { AuthVisual } from '@/components/auth/AuthVisual';
import { Logo } from '@/components/Logo';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: signInError } = await signIn(email, password);
    setLoading(false);
    if (signInError) {
      setError(signInError);
    } else {
      navigate('/app');
    }
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: Visual (desktop only) */}
      <div className="hidden lg:block">
        <AuthVisual />
      </div>

      {/* Right: Form */}
      <div className="flex items-center justify-center p-6 sm:p-10 bg-slate-mist relative">
        {/* Mobile logo */}
        <Link to="/" className="lg:hidden absolute top-6 left-6">
          <Logo size="sm" />
        </Link>

        <div className="w-full max-w-md">
          <Link to="/" className="hidden lg:flex items-center gap-2 text-sm text-slate-500 hover:text-midnight-500 mb-8 transition-colors">
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-midnight-500 mb-2">Welcome back</h1>
          <p className="text-slate-500 mb-8">Log in to your Lexora AI account</p>

          {error && (
            <div className="flex items-start gap-2.5 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 mb-5">
              <AlertCircle size={18} className="text-rose-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-rose-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-midnight-500 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field pl-11"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="block text-sm font-medium text-midnight-500">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs text-indigo-soft hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-field pl-11 pr-11"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{' '}
              <Link to="/signup" className="text-indigo-soft font-medium hover:underline">
                Create account
              </Link>
            </p>
          </div>

          <p className="mt-6 text-xs text-slate-400 text-center leading-relaxed">
            By logging in, you agree to our{' '}
            <a href="#terms" className="hover:underline">Terms</a> and{' '}
            <a href="#privacy" className="hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
