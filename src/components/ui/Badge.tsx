import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Tone = 'magenta' | 'navy' | 'green' | 'amber';

const tones: Record<Tone, string> = {
  magenta: 'bg-magenta-50 text-magenta-700 border border-magenta-200',
  navy: 'bg-navy-50 text-navy-800 border border-navy-200',
  green: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  amber: 'bg-amber-50 text-amber-700 border border-amber-200',
};

/** Selo/etiqueta de status (ex.: "Aberto", "Em breve", "Encerrado"). */
export function Badge({ tone = 'magenta', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={cn('badge', tones[tone], className)}>{children}</span>
  );
}