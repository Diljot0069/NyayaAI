import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Globe,
  Languages,
  Lock,
  Trash2,
  Check,
  AlertCircle,
  ShieldCheck,
  Settings2,
  Sparkles,
  ChevronDown,
  Fingerprint,
  KeyRound,
  AlertTriangle,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { COUNTRIES, type Country } from '@/types';

const LANGUAGES = [
  'English',
  'Hindi',
  'Spanish',
  'French',
  'German',
  'Arabic',
  'Mandarin',
  'Portuguese',
];

export function SettingsPage() {
  const { profile, updateProfile, updatePassword, user } = useAuth();

  const [fullName, setFullName] = useState(profile?.fullName || '');
  const [jurisdiction, setJurisdiction] = useState<Country>(
    (profile?.preferredJurisdiction as Country) || 'India'
  );
  const [language, setLanguage] = useState(
    profile?.preferredLanguage || 'English'
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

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

  async function handlePasswordChange(e: FormEvent) {
    e.preventDefault();
    setPasswordError('');
    setPasswordSaved(false);

    if (newPassword.length < 8) {
      setPasswordError('Password must contain at least 8 characters.');
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setPasswordError('The passwords do not match.');
      return;
    }

    setPasswordSaving(true);
    const result = await updatePassword(newPassword);
    setPasswordSaving(false);

    if (result.error) {
      setPasswordError(result.error);
      return;
    }

    setPasswordSaved(true);
    setNewPassword('');
    setConfirmNewPassword('');
    setShowPasswordForm(false);
  }

  const initials = (fullName || profile?.email || user?.email || 'U')
    .split(' ')
    .map((s: string) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const email = profile?.email || user?.email || '';

  return (
    <div className="min-h-full bg-[#f8f7f3]">
      <div className="mx-auto max-w-[1120px] px-5 py-8 sm:px-8 lg:px-12">

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#eadfc9] bg-[#f8f0e3] px-3 py-1.5">
            <Settings2 size={13} className="text-[#a87932]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#986c28]">
              Account preferences
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#211f1b] sm:text-4xl">
                Settings
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#817a70] sm:text-base">
                Manage your personal information, legal preferences and
                account security.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#91897e]">
              <ShieldCheck size={16} className="text-[#a87932]" />
              Your account, your preferences
            </div>
          </div>
        </motion.div>

        {/* Account identity banner */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="relative mb-7 overflow-hidden rounded-2xl bg-[#211f1b] p-6 text-white shadow-[0_12px_30px_rgba(30,25,15,0.10)] sm:p-8"
        >
          <div className="pointer-events-none absolute -right-12 -top-32 h-72 w-72 rounded-full border border-[#c49a53]/20" />
          <div className="pointer-events-none absolute -right-2 -top-24 h-52 w-52 rounded-full border border-[#c49a53]/20" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#d4ad68]/30 bg-[#c49a53]/15 font-display text-2xl font-bold text-[#e7bd73]">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[#d6b477]">
                Your NyayaAI account
              </p>
              <h2 className="truncate font-display text-xl font-bold sm:text-2xl">
                {fullName || 'Welcome to NyayaAI'}
              </h2>
              <p className="mt-1 truncate text-sm text-[#b8b0a3]">
                {email}
              </p>
            </div>

            <div className="sm:ml-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4ad68]/25 bg-[#d4ad68]/10 px-3 py-2 text-[10px] font-semibold text-[#e5c78f]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Account active
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">

          {/* Main settings */}
          <form onSubmit={handleSave} className="space-y-6">

            {/* Profile */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="overflow-hidden rounded-2xl border border-[#e9e2d7] bg-white shadow-[0_5px_20px_rgba(30,25,15,0.025)]"
            >
              <div className="flex items-center gap-3 border-b border-[#eee9e0] px-5 py-5 sm:px-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f8f0e3] text-[#a87932]">
                  <User size={19} />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#302c27]">
                    Personal information
                  </h2>
                  <p className="mt-0.5 text-xs text-[#91897e]">
                    Update your account details
                  </p>
                </div>
              </div>

              <div className="space-y-5 p-5 sm:p-7">

                {/* Full name */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#514b42]">
                    Full name
                  </label>
                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a39b8f]"
                    />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="h-12 w-full rounded-xl border border-[#e9e3d9] bg-[#faf9f6] pl-11 pr-4 text-sm text-[#302c27] outline-none transition-all placeholder:text-[#aaa398] focus:border-[#c5a16a] focus:bg-white focus:ring-4 focus:ring-[#c5a16a]/10"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#514b42]">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a39b8f]"
                    />
                    <input
                      type="email"
                      value={email}
                      disabled
                      className="h-12 w-full cursor-not-allowed rounded-xl border border-[#e9e3d9] bg-[#f5f4f0] pl-11 pr-4 text-sm text-[#91897e]"
                    />
                  </div>
                  <p className="mt-2 text-[10px] text-[#aaa398]">
                    Your registered email address cannot be edited here.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Legal preferences */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="overflow-hidden rounded-2xl border border-[#e9e2d7] bg-white shadow-[0_5px_20px_rgba(30,25,15,0.025)]"
            >
              <div className="flex items-center gap-3 border-b border-[#eee9e0] px-5 py-5 sm:px-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf7f0] text-[#39845e]">
                  <Globe size={19} />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#302c27]">
                    Legal preferences
                  </h2>
                  <p className="mt-0.5 text-xs text-[#91897e]">
                    Personalize your legal AI experience
                  </p>
                </div>
              </div>

              <div className="space-y-5 p-5 sm:p-7">

                {/* Jurisdiction */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#514b42]">
                    Preferred jurisdiction
                  </label>
                  <div className="relative">
                    <Globe
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a39b8f]"
                    />
                    <select
                      value={jurisdiction}
                      onChange={(e) => setJurisdiction(e.target.value as Country)}
                      className="h-12 w-full appearance-none rounded-xl border border-[#e9e3d9] bg-[#faf9f6] pl-11 pr-11 text-sm text-[#302c27] outline-none transition-all focus:border-[#c5a16a] focus:bg-white focus:ring-4 focus:ring-[#c5a16a]/10"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#91897e]"
                    />
                  </div>
                  <p className="mt-2 text-[10px] text-[#aaa398]">
                    Used as the default legal jurisdiction for your questions.
                  </p>
                </div>

                {/* Language */}
                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#514b42]">
                    Preferred language
                  </label>
                  <div className="relative">
                    <Languages
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a39b8f]"
                    />
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-[#e9e3d9] bg-[#faf9f6] pl-11 pr-11 text-sm text-[#302c27] outline-none transition-all focus:border-[#c5a16a] focus:bg-white focus:ring-4 focus:ring-[#c5a16a]/10"
                    >
                      {LANGUAGES.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#91897e]"
                    />
                  </div>
                  <p className="mt-2 text-[10px] text-[#aaa398]">
                    Your preferred language for legal explanations.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Feedback */}
            {error && (
              <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3">
                <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-500" />
                <p className="text-sm text-rose-700">{error}</p>
              </div>
            )}

            {saved && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                <Check size={17} />
                Your account preferences have been saved successfully.
              </div>
            )}

            {/* Save */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#e9e2d7] bg-white p-5 sm:flex-row sm:items-center sm:px-7">
              <div>
                <p className="text-sm font-semibold text-[#302c27]">
                  Save your preferences
                </p>
                <p className="mt-1 text-xs text-[#91897e]">
                  Your changes will be applied to your account.
                </p>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex min-w-[155px] items-center justify-center gap-2 rounded-xl bg-[#211f1b] px-6 py-3 text-sm font-semibold text-white shadow-[0_5px_15px_rgba(30,25,15,0.10)] transition-all hover:-translate-y-0.5 hover:bg-[#39342d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  'Saving...'
                ) : saved ? (
                  <>
                    <Check size={17} />
                    Saved
                  </>
                ) : (
                  <>
                    <Check size={17} className="text-[#e7bd73]" />
                    Save changes
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Side panel */}
          <aside className="space-y-5">

            {/* Security */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="overflow-hidden rounded-2xl border border-[#e9e2d7] bg-white shadow-[0_5px_20px_rgba(30,25,15,0.025)]"
            >
              <div className="border-b border-[#eee9e0] p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf7f0] text-[#39845e]">
                  <Lock size={19} />
                </div>
                <h2 className="font-display text-base font-bold text-[#302c27]">
                  Account security
                </h2>
                <p className="mt-1 text-xs leading-5 text-[#91897e]">
                  Keep your account and personal information protected.
                </p>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f5f4f0] text-[#827b70]">
                    <Fingerprint size={17} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#514b42]">
                      Account identity
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#a39b8f]">
                      Managed through authentication
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f5f4f0] text-[#827b70]">
                    <KeyRound size={17} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#514b42]">
                      Password protection
                    </p>
                    <p className="mt-0.5 text-[10px] text-[#a39b8f]">
                      Secure account access
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#e9e3d9] bg-[#faf9f6] p-3">
                  <p className="flex items-center gap-2 text-[11px] font-semibold text-[#514b42]">
                    <ShieldCheck size={14} className="text-[#39845e]" />
                    Security matters
                  </p>
                  <p className="mt-1 text-[10px] leading-5 text-[#91897e]">
                    Never share your password or authentication codes with anyone.
                  </p>
                </div>

                {passwordSaved && (
                  <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700">
                    Password updated successfully.
                  </p>
                )}

                {passwordError && (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                    {passwordError}
                  </p>
                )}

                {!showPasswordForm ? (
                  <button
                    type="button"
                    onClick={() => {
                      setPasswordError('');
                      setPasswordSaved(false);
                      setShowPasswordForm(true);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e9e2d7] bg-[#faf9f6] px-4 py-3 text-xs font-semibold text-[#514b42] transition hover:border-[#c5a16a] hover:bg-[#f8f0e3]"
                  >
                    <Lock size={15} />
                    Change password
                  </button>
                ) : (
                  <form onSubmit={handlePasswordChange} className="space-y-3">
                    <input
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New password (8+ characters)"
                      className="w-full rounded-xl border border-[#e9e3d9] bg-[#faf9f6] px-3 py-3 text-xs text-[#302c27] outline-none focus:border-[#c5a16a] focus:ring-2 focus:ring-[#c5a16a]/10"
                    />
                    <input
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className="w-full rounded-xl border border-[#e9e3d9] bg-[#faf9f6] px-3 py-3 text-xs text-[#302c27] outline-none focus:border-[#c5a16a] focus:ring-2 focus:ring-[#c5a16a]/10"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setShowPasswordForm(false);
                          setPasswordError('');
                          setNewPassword('');
                          setConfirmNewPassword('');
                        }}
                        className="flex-1 rounded-xl border border-[#e9e2d7] px-3 py-2.5 text-xs font-semibold text-[#625c52] hover:bg-[#faf9f6]"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={passwordSaving}
                        className="flex-1 rounded-xl bg-[#211f1b] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#39342d] disabled:opacity-60"
                      >
                        {passwordSaving ? 'Updating...' : 'Update password'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.section>

            {/* Product identity */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="rounded-2xl bg-[#211f1b] p-5 text-white shadow-[0_8px_24px_rgba(30,25,15,0.08)]"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4ad68]/30 bg-[#d4ad68]/10 text-[#e7bd73]">
                <Sparkles size={19} />
              </div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#d6b477]">
                NyayaAI
              </p>
              <h3 className="mt-2 font-display text-lg font-bold">
                Legal clarity, made simpler.
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#b8b0a3]">
                Your workspace for understanding legal documents, exploring
                legal concepts and making informed decisions.
              </p>
            </motion.section>

            {/* Danger zone */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="overflow-hidden rounded-2xl border border-rose-200 bg-white"
            >
              <div className="flex items-center gap-2 border-b border-rose-100 bg-rose-50/70 px-5 py-4">
                <AlertTriangle size={17} className="text-rose-600" />
                <h2 className="text-sm font-bold text-rose-700">
                  Danger zone
                </h2>
              </div>

              <div className="p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                  <Trash2 size={17} />
                </div>

                <h3 className="text-sm font-semibold text-[#302c27]">
                  Delete account
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-[#91897e]">
                  Permanently deleting your account and associated data is
                  irreversible. This action requires a verified deletion
                  workflow.
                </p>

                <button
                  type="button"
                  disabled
                  title="Account deletion workflow is not configured yet"
                  className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-400"
                >
                  <Trash2 size={15} />
                  Delete account
                  <span className="ml-auto text-[9px] font-medium">Unavailable</span>
                </button>
              </div>
            </motion.section>
          </aside>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#e9e3d9] pt-5 sm:flex-row">
          <div className="flex items-center gap-2 text-[11px] text-[#969087]">
            <ShieldCheck size={14} className="text-[#a87932]" />
            Your account and preferences
          </div>
          <p className="text-[10px] text-[#aaa398]">
            NyayaAI · Legal information, made accessible.
          </p>
        </div>
      </div>
    </div>
  );
}
