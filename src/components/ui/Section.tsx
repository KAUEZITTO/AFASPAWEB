import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  /** 'white' (padrão) | 'navy' (fundo azul escuro) | 'light' (azul bem claro) */
  tone?: 'white' | 'navy' | 'light';
}

/**
 * Seção padrão do site com largura máxima, espaçamento responsivo
 * e presets de fundo (inclui variações de cor entre seções).
 */
export function Section({
  tone = 'white',
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        'py-14 sm:py-20',
        tone === 'navy' && 'bg-hero-pattern text-white',
        tone === 'light' && 'bg-navy-50/50',
        className
      )}
      {...props}
    >
      <div className="container-site">{children}</div>
    </section>
  );
}

/** Cabeçalho de seção com título e opção de subtítulo. */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  return (
    <div className={cn('mb-10 max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && (
        <p className={cn('mb-2 text-sm font-bold uppercase tracking-widest', light ? 'text-magenta-300' : 'text-magenta-600')}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn('font-display text-2xl uppercase tracking-tight sm:text-3xl lg:text-4xl', light ? 'text-white' : 'text-navy-900')}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn('mt-3 text-base leading-relaxed', light ? 'text-navy-100' : 'text-navy-300')}>
          {subtitle}
        </p>
      )}
    </div>
  );
}