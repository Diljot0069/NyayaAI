import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Globe, Languages, Lock, Trash2, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { COUNTRIES, type Country } from '@/types';

const LANGUAGES = ['English', 'Hindi', 'Spanish', 'French', 'German', 'Arabic', 'Mandarin', 'Portuguese'];

export function SettingsPage() {
  const { profile, updateProfile, user } = useAuth();
  const [fullName, setFullName] = useState(profile?.fullName || '');
  const [jurisdiction, setJurisdiction] = useState<Country>(profile?.preferredJurisdiction as Country || 'India');
  const [language, setLanguage] = useState(profile?.preferredLanguage || 'English');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSaved(false);

    const { error: updateError } = await updateProfile({
      fullName,
      preferredJurisdiction: jurisdiction,
      preferredLanguage: language,
    });

    setSaving(false);
    if (updateError) {
      setError(updateError);
    } else {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  }

  const initials = (fullName || profile?.email || 'U')
    .split(' ')
    .map((s: string) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-midnight-500 mb-2">Settings</h1>
        <p className="text-slate-500">Manage your account and preferences.</p>
      </div>

      {/* Profile section */}
      <form onSubmit={handleSave} className="space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <h2 className="font-display font-semibold text-midnight-500 mb-4 flex items-center gap-2">
            <User size={18} className="text-indigo-soft" />
            Profile
          </h2>

          {/* Avatar */}
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xl font-semibold">
              {initials}
            </div>
            <div>
              <p className="text-sm font-medium text-midnight-500">{fullName || 'Your name'}</p>
              <p className="text-xs text-slate-400">{profile?.email || user?.email}</p>
            </div>
          </div>

          {/* Full name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-midnight-500 mb-1.5">Full Name</label>
            <div className="relative">
              <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-field pl-11"
                placeholder="Your full name"
              />
            </div>
          </div>

          {/* Email (read-only) */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-midnight-500 mb-1.5">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                value={profile?.email || user?.email || ''}
                disabled
                className="input-field pl-11 bg-slate-50 text-slate-400"
              />
            </div>
          </div>

          {/* Jurisdiction */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-midnight-500 mb-1.5">Preferred Jurisdiction</label>
            <div className="relative">
              <Globe size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value as Country)}
                className="input-field pl-11 appearance-none"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Language */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-midnight-500 mb-1.5">Preferred Language</label>
            <div className="relative">
              <Languages size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="input-field pl-11 appearance-none"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-start gap-2.5 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3 mb-4">
              <AlertCircle size={18} className="text-rose-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-rose-700">{error}</p>
            </div>
          )}

          {/* Save button */}
          <button type="submit" disabled={saving} className="btn-primary w-full disabled:opacity-60">
            {saving ? 'Saving...' : saved ? (
              <span className="flex items-center gap-2"><Check size={18} /> Saved!</span>
            ) : 'Save Changes'}
          </button>
        </motion.div>
      </form>

      {/* Security section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card p-6 mt-5"
      >
        <h2 className="font-display font-semibold text-midnight-500 mb-4 flex items-center gap-2">
          <Lock size={18} className="text-indigo-soft" />
          Security
        </h2>
        <button className="btn-secondary w-full text-sm">
          <Lock size={16} />
          Change Password
        </button>
      </motion.div>

      {/* Danger zone */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-6 mt-5 border-rose-200"
      >
        <h2 className="font-display font-semibold text-rose-600 mb-2 flex items-center gap-2">
          <Trash2 size={18} />
          Delete Account
        </h2>
        <p className="text-sm text-slate-500 mb-4">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <button className="w-full px-6 py-3 rounded-xl font-medium text-rose-600 bg-rose-50 border border-rose-200 hover:bg-rose-100 transition-colors text-sm">
          Delete Account
        </button>
      </motion.div>
    </div>
  );
}
