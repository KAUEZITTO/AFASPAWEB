import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

/** Cabeçalho de página interna sobre fundo azul escuro. */
export function PageHeader({ eyebrow, title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-hero-pattern py-14 text-white sm:py-20">
      <div className={cn('container-site', children && 'flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between')}>
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-magenta-300">{eyebrow}</p>
          )}
          <h1 className="font-display text-3xl uppercase tracking-tight sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-3 text-navy-100">{subtitle}</p>}
        </div>
        {children}
      </div>
      <svg viewBox="0 0 1440 60" className="block w-full" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#ffffff" d="M0,40 C240,70 480,5 720,24 C960,43 1240,72 1440,30 L1440,60 L0,60 Z" />
      </svg>
    </section>
  );
}