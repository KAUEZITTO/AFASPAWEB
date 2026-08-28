// ============================================================
//  Utilitários auxiliares do painel administrativo
// ============================================================
import type { ReactNode } from 'react';

/**
 * Gera e baixa um arquivo CSV a partir de um array de objetos.
 * Usado para exportar a lista de inscritos em cursos.
 */
export function baixarCSV(cabecalhos: string[], linhas: (string | number)[][], nomeArquivo: string) {
  // separador ';' para abrir direto no Excel (pt-BR)
  const conteudo = [cabecalhos, ...linhas]
    .map((linha) =>
      linha
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(';')
    )
    .join('\n');

  // BOM para acentuação correta no Excel
  const blob = new Blob(['\uFEFF' + conteudo], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${nomeArquivo}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** Cabeçalho padrão das páginas internas do painel. */
export function AdminTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h1 className="font-display text-2xl uppercase text-navy-900">{title}</h1>
        {subtitle && <p className="mt-1 text-navy-300">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}