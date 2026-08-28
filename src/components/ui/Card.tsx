import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Cartão base usado em toda a aplicação (notícias, cursos, parceiros).
 * Elevação suave e cantos arredondados no estilo institucional.
 */
export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'group overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lg',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Área de conteúdo interno do cartão (afasta das bordas). */
export function CardBody({ className, children, ...props }: CardProps) {
  return (
    <div className={cn('p-5 sm:p-6', className)} {...props}>
      {children}
    </div>
  );
}