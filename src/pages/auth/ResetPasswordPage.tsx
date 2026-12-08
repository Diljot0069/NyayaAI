import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, AlertCircle, ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { AuthVisual } from '@/components/auth/AuthVisual';

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const { updatePassword, session, loading } = useAuth();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Your password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }

    setSaving(true);

    const { error: updateError } = await updatePassword(password);

    setSaving(false);

    if (updateError) {
      setError(updateError);
      return;
    }

    setSuccess(true);
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-mist">
      <div className="hidden lg:block">
        <AuthVisual />
      </div>

      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <Link
            to="/login"
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-midnight-500 mb-8"
          >
            <ArrowLeft size={16} />
            Back to login
          </Link>

          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center mb-6">
            <ShieldCheck size={25} className="text-amber-600" />
          </div>

          <h1 className="font-display text-3xl font-bold text-midnight-500 mb-2">
            Create a new password
          </h1>

          <p className="text-slate-500 mb-8">
            Choose a strong password to secure your NyayaAI account.
          </p>

          {loading ? (
            <p className="text-sm text-slate-500">Verifying your recovery link...</p>
          ) : success ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <CheckCircle2 size={24} className="text-emerald-600 mb-3" />
              <h2 className="font-semibold text-emerald-800 mb-1">
                Password updated successfully!
              </h2>
              <p className="text-sm text-emerald-700 mb-4">
                Your NyayaAI account now has a new password.
              </p>
              <button
                onClick={() => navigate('/app/settings', { replace: true })}
                className="btn-primary w-full"
              >
                Continue to NyayaAI
              </button>
            </div>
          ) : !session ? (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
              <AlertCircle size={22} className="text-rose-500 mb-3" />
              <h2 className="font-semibold text-rose-800 mb-1">
                Recovery link unavailable
              </h2>
              <p className="text-sm text-rose-700 mb-4">
                This link may have expired or already been used. Request a new password
                recovery email to continue.
              </p>
              <Link to="/forgot-password" className="btn-primary w-full justify-center">
                Request a new link
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-start gap-2.5 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
                  <AlertCircle size={18} className="text-rose-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-rose-700">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-midnight-500 mb-1.5">
                  New password
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="input-field pl-11"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-midnight-500 mb-1.5">
                  Confirm new password
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Enter your password again"
                    className="input-field pl-11"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="btn-primary w-full disabled:opacity-60"
              >
                {saving ? 'Updating password...' : 'Update password'}
              </button>
            </form>
          )}

          <p className="text-xs text-slate-400 text-center mt-8">
            NyayaAI · Secure account recovery
          </p>
        </div>
      </div>
    </div>
  );
}
