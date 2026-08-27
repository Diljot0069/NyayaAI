import { Scale, Sparkles, Shield } from 'lucide-react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  textClassName?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', showText = true, textClassName = '', size = 'md' }: LogoProps) {
  const sizes = {
    sm: { icon: 28, text: 'text-lg' },
    md: { icon: 36, text: 'text-xl' },
    lg: { icon: 48, text: 'text-2xl' },
  };
  const s = sizes[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative" style={{ width: s.icon, height: s.icon }}>
        <div className="absolute inset-0 rounded-xl bg-midnight-500 border border-gold-500/40" />
        <div className="absolute inset-0 rounded-xl flex items-center justify-center">
          <div className="relative flex items-center justify-center">
            <Scale
              size={s.icon * 0.5}
              className="text-gold-400 relative z-10"
              strokeWidth={2}
            />
            <Sparkles
              size={s.icon * 0.28}
              className="text-gold-300 absolute -top-1 -right-1 z-20"
            />
          </div>
        </div>
        <Shield
          size={s.icon * 0.4}
          className="text-gold-500/50 absolute -bottom-0.5 -left-0.5 z-20"
          strokeWidth={1.5}
        />
      </div>
      {showText && (
        <span className={`font-display font-bold tracking-tight text-midnight-500 ${s.text} ${textClassName}`}>
          Nyaya<span className="gradient-text"> AI</span>
        </span>
      )}
    </div>
  );
}
