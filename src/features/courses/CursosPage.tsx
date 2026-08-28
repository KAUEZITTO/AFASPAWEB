import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/lib/PageHeader';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { IconCalendar, IconClock, IconPin, IconArrowRight } from '@/components/ui/icons';
import { listCursos } from '@/lib/api/courses';
import type { Curso, StatusCurso } from '@/lib/supabase/types';
import { cn } from '@/lib/utils';

const statusLabel: Record<StatusCurso, { text: string; tone: 'green' | 'magenta' | 'navy' }> = {
  aberto: { text: 'Inscrições abertas', tone: 'green' },
  em_breve: { text: 'Em breve', tone: 'magenta' },
  encerrado: { text: 'Encerrado', tone: 'navy' },
};

const FILTROS: { valor: StatusCurso | 'todos'; label: string }[] = [
  { valor: 'todos', label: 'Todos' },
  { valor: 'aberto', label: 'Com inscrições abertas' },
  { valor: 'em_breve', label: 'Em breve' },
  { valor: 'encerrado', label: 'Encerrados' },
];

function formatValor(v?: number) {
  if (!v || v === 0) return 'Gratuito';
  return `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}

function formatDataCurso(d?: string | null) {
  if (!d) return '';
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
}

/** Listagem de cursos/eventos com filtro por status. */
export function CursosPage() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const filtro = (searchParams.get('status') ?? 'todos') as StatusCurso | 'todos';

  useEffect(() => {
    listCursos()
      .then(setCursos)
      .finally(() => setLoading(false));
  }, []);

  const filtrados =
    filtro === 'todos' ? cursos : cursos.filter((c) => c.status === filtro);

  function mudarFiltro(valor: StatusCurso | 'todos') {
    if (valor === 'todos') setSearchParams({});
    else setSearchParams({ status: valor });
  }

  return (
    <>
      <Seo
        title="Cursos e Eventos | AFASPA"
        description="Cursos, eventos, palestras e capacitações presenciais e online para farmacêuticos do Pará."
      />
      <PageHeader
        eyebrow="Agenda"
        title="Cursos e Eventos"
        subtitle="Capacitação contínua e encontros da categoria, presenciais e online."
      />

      <section className="container-site py-10 sm:py-14">
        {/* Filtros por status */}
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por status">
          {FILTROS.map((f) => (
            <button
              key={f.valor}
              onClick={() => mudarFiltro(f.valor)}
              aria-pressed={filtro === f.valor}
              className={cn(
                'min-h-[44px] rounded-xl px-5 py-2.5 text-sm font-bold uppercase transition-colors',
                filtro === f.valor
                  ? 'bg-magenta-600 text-white'
                  : 'border border-navy-200 text-navy-700 hover:bg-navy-50'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <Spinner />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtrados.map((c) => {
              const st = statusLabel[c.status];
              return (
                <Link key={c.id} to={`/cursos/${c.id}`}>
                  <Card className="h-full flex flex-col">
                    <CardBody className="flex flex-1 flex-col">
                      <div className="flex items-center justify-between">
                        <Badge tone={st.tone}>{st.text}</Badge>
                        {c.modalidade === 'online' && (
                          <span className="text-xs font-bold uppercase text-navy-400">Online</span>
                        )}
                      </div>
                      <h2 className="mt-3 font-display text-lg uppercase leading-snug text-navy-900">
                        {c.titulo}
                      </h2>
                      {c.professor && (
                        <p className="mt-1 text-sm font-semibold text-magenta-600">{c.professor}</p>
                      )}
                      <ul className="mt-4 space-y-2 text-sm text-navy-300">
                        <li className="flex items-center gap-2">
                          <IconCalendar className="h-4 w-4 shrink-0 text-magenta-500" />
                          {formatDataCurso(c.data_inicio)}
                        </li>
                        {c.horario && (
                          <li className="flex items-center gap-2">
                            <IconClock className="h-4 w-4 shrink-0 text-magenta-500" />
                            {c.horario}
                          </li>
                        )}
                        {c.local && (
                          <li className="flex items-center gap-2">
                            <IconPin className="h-4 w-4 shrink-0 text-magenta-500" />
                            {c.local}
                          </li>
                        )}
                      </ul>
                      <div className="mt-4 flex items-center justify-between border-t border-navy-100 pt-3">
                        <span className="font-bold text-navy-800">{formatValor(c.valor)}</span>
                        <span className="arrow-link">
                          Ver detalhes <IconArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </CardBody>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}