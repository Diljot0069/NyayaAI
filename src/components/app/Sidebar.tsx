import { NavLink, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  MessageSquare,
  FileSearch,
  FolderOpen,
  Bookmark,
  History,
  Settings,
  LogOut,
  X,
  ChevronRight,
} from 'lucide-react';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/lib/auth-context';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/app' },
  { icon: MessageSquare, label: 'Ask Nyaya AI', path: '/app/chat' },
  { icon: FileSearch, label: 'Analyze Document', path: '/app/analyze' },
  { icon: FolderOpen, label: 'My Documents', path: '/app/documents' },
  { icon: Bookmark, label: 'Saved Insights', path: '/app/insights' },
  { icon: History, label: 'Chat History', path: '/app/history' },
  { icon: Settings, label: 'Settings', path: '/app/settings' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  const initials = (profile?.fullName || profile?.email || user?.email || 'U')
    .split(' ')
    .map((s: string) => s[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-midnight-500/40 backdrop-blur-sm z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <Link to="/app" onClick={onClose}>
            <Logo size="sm" />
          </Link>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-midnight-500">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/app'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-brand-soft text-indigo-soft border border-indigo-soft/20'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-midnight-500'
                    }`
                  }
                >
                  <item.icon size={18} className="flex-shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* User profile section */}
        <div className="border-t border-slate-200 p-3">
          <button
            onClick={() => { navigate('/app/settings'); onClose(); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-midnight-500 truncate">
                {profile?.fullName || 'User'}
              </p>
              <p className="text-xs text-slate-400 truncate">{profile?.email || user?.email}</p>
            </div>
          </button>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors mt-1"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
