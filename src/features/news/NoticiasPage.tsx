import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/lib/PageHeader';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { IconArrowRight } from '@/components/ui/icons';
import { listNoticiasPublicadas } from '@/lib/api/news';
import type { Noticia } from '@/lib/supabase/types';
import { formatarData } from '@/features/home/LatestNews';

const POR_PAGINA = 6;

/** Listagem paginada de notícias/comunicados. */
export function NoticiasPage() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const paginaAtual = Number(searchParams.get('pagina') ?? '1') || 1;
  const totalPaginas = Math.max(1, Math.ceil(noticias.length / POR_PAGINA));
  const inicio = (paginaAtual - 1) * POR_PAGINA;
  const visiveis = noticias.slice(inicio, inicio + POR_PAGINA);

  useEffect(() => {
    listNoticiasPublicadas()
      .then(setNoticias)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Seo
        title="Notícias | AFASPA"
        description="Acompanhe as notícias, comunicados e novidades da Associação Farmacêutica do Pará."
      />
      <PageHeader eyebrow="Comunicação" title="Notícias e comunicados" />
      <section className="container-site py-12 sm:py-16">
        {loading ? (
          <Spinner />
        ) : visiveis.length === 0 ? (
          <p className="py-16 text-center text-navy-300">Nenhuma notícia publicada ainda.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiveis.map((n) => (
              <Link key={n.id} to={`/noticias/${n.id}`}>
                <Card className="h-full flex flex-col">
                  <div className="flex h-44 items-center justify-center bg-hero-pattern text-magenta-300">
                    {n.imagem_url ? (
                      <img src={n.imagem_url} alt={n.titulo} loading="lazy" className="h-full w-full object-cover" />
                    ) : (
                      <span className="font-display uppercase">AFASPA</span>
                    )}
                  </div>
                  <CardBody className="flex flex-1 flex-col">
                    <p className="text-xs font-bold uppercase tracking-wide text-magenta-600">
                      {formatarData(n.criado_em)}
                    </p>
                    <h2 className="mt-2 font-display text-base uppercase leading-snug text-navy-900">{n.titulo}</h2>
                    <p className="mt-2 line-clamp-3 text-sm text-navy-300">{n.resumo}</p>
                    <span className="arrow-link mt-auto pt-3">
                      Ler notícia <IconArrowRight className="h-4 w-4" />
                    </span>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {/* Paginação */}
        {totalPaginas > 1 && (
          <nav aria-label="Paginação" className="mt-10 flex items-center justify-center gap-2">
            {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setSearchParams({ pagina: String(p) })}
                aria-current={p === paginaAtual ? 'page' : undefined}
                className={
                  p === paginaAtual
                    ? 'flex h-11 w-11 items-center justify-center rounded-xl bg-magenta-600 font-bold text-white'
                    : 'flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 text-navy-700 hover:bg-navy-50'
                }
              >
                {p}
              </button>
            ))}
          </nav>
        )}
      </section>
    </>
  );
}