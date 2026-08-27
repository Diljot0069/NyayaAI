import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Github } from 'lucide-react';
import { Logo } from '@/components/Logo';

const FOOTER_LINKS = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Security', href: '#security' },
  ],
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms of Service', href: '#terms' },
    { label: 'AI Disclaimer', href: '#disclaimer' },
  ],
};

export function Footer() {
  return (
    <footer id="about" className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-slate-500 leading-relaxed max-w-xs">
              Understand the law. Understand your rights. Your intelligent legal companion for documents, contracts,
              clauses, and legal questions.
            </p>
            <div className="flex items-center gap-3 mt-5">
                <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-indigo-soft/10 hover:text-indigo-soft transition-colors">
                  <Twitter size={16} />
                </a>
                <a href="#" aria-label="LinkedIn" className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-indigo-soft/10 hover:text-indigo-soft transition-colors">
                  <Linkedin size={16} />
                </a>
                <a href="#" aria-label="GitHub" className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-indigo-soft/10 hover:text-indigo-soft transition-colors">
                  <Github size={16} />
                </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-semibold text-sm text-midnight-500 mb-3">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-slate-500 hover:text-indigo-soft transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-8 border-t border-slate-200">
          <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
            Nyaya AI provides general legal information and document analysis for informational purposes. It does not
            provide legal representation or establish an attorney-client relationship. Laws vary by jurisdiction and may
            change over time. For decisions involving significant legal rights, obligations, money, or risk, consult a
            qualified legal professional.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-400">© 2026 Nyaya AI. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-xs text-slate-400 hover:text-indigo-soft transition-colors">
                Log In
              </Link>
              <Link to="/signup" className="text-xs text-slate-400 hover:text-indigo-soft transition-colors">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
