import { cn } from '@/lib/utils';

/**
 * Logo da AFASPA.
 * Usa o arquivo em /public/logo/afaspa-logo.png quando disponível
 * (logo oficial). Se o arquivo não existir, exibe o SVG placeholder.
 */
export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <img
        src="/logo/afaspa-logo.svg"
        alt="AFASPA - Associação Farmacêutica de Ação Social e Profissional do Pará"
        className="h-12 w-auto sm:h-14"
        onError={(e) => {
          // Fallback textual se a imagem não carregar
          (e.currentTarget as HTMLImageElement).style.display = 'none';
        }}
      />
      {dark && <span className="sr-only">AFASPA - Associação Farmacêutica</span>}
    </span>
  );
}