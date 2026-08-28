import { cn } from '@/lib/utils';

/** Indicador de carregamento simples no estilo da marca. */
export function Spinner({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Carregando..."
      className={cn('mx-auto my-10 h-10 w-10 animate-spin rounded-full border-4 border-navy-200 border-t-magenta-600', className)}
    />
  );
}