import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardBody } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { IconArrowRight } from '@/components/ui/icons';
import { listNoticiasPublicadas } from '@/lib/api/news';
import type { Noticia } from '@/lib/supabase/types';

/** Formata data para exibição em pt-BR. */
export function formatarData(iso?: string) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
}

/** Grid das 3-4 últimas notícias na home. */
export function LatestNews() {
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listNoticiasPublicadas()
      .then((lista) => setNoticias(lista.slice(0, 3)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Section tone="light">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="Fique por dentro"
          title="Últimas notícias"
          subtitle="Comunicados e novidades da associação para a categoria."
        />
        <Link to="/noticias" className="mb-10 shrink-0">
          <Button variant="outline" size="sm">
            Ver todas <IconArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {noticias.map((n) => (
            <Link key={n.id} to={`/noticias/${n.id}`}>
              <Card className="h-full flex flex-col">
                <div className="flex h-44 items-center justify-center bg-hero-pattern text-magenta-300">
                  {n.imagem_url ? (
                    <img
                      src={n.imagem_url}
                      alt={n.titulo}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-display uppercase">AFASPA</span>
                  )}
                </div>
                <CardBody className="flex flex-1 flex-col">
                  <p className="text-xs font-bold uppercase tracking-wide text-magenta-600">
                    {formatarData(n.criado_em)}
                  </p>
                  <h3 className="mt-2 font-display text-base uppercase leading-snug text-navy-900">
                    {n.titulo}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-navy-300">
                    {n.resumo}
                  </p>
                  <span className="arrow-link mt-auto pt-3">
                    Ler notícia <IconArrowRight className="h-4 w-4" />
                  </span>
                </CardBody>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Section>
  );
}