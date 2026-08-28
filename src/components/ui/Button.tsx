import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const base =
  'inline-flex items-center justify-center gap-2 font-bold uppercase tracking-wide transition-all duration-200 focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]';

const variants: Record<Variant, string> = {
  // Rosa CTA principal
  primary: 'bg-magenta-600 text-white hover:bg-magenta-700 shadow-magenta rounded-xl',
  // Azul institucional
  secondary: 'bg-navy-800 text-white hover:bg-navy-700 rounded-xl',
  // Contorno rosa
  outline: 'border-2 border-magenta-500 text-magenta-600 hover:bg-magenta-500 hover:text-white rounded-xl',
  // Contorno branco (sobre fundo escuro)
  ghost: 'border-2 border-white/40 text-white hover:border-white hover:bg-white/10 rounded-xl',
  // Sólido branco (sobre fundo escuro)
  white: 'bg-white text-navy-800 hover:bg-navy-50 rounded-xl',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}