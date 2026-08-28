import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { IconCalendar, IconClock, IconPin, IconArrowRight } from '@/components/ui/icons';
import { listCursos } from '@/lib/api/courses';
import type { Curso, StatusCurso } from '@/lib/supabase/types';

const statusLabel: Record<StatusCurso, { text: string; tone: 'green' | 'magenta' | 'navy' }> = {
  aberto: { text: 'Inscrições abertas', tone: 'green' },
  em_breve: { text: 'Em breve', tone: 'magenta' },
  encerrado: { text: 'Encerrado', tone: 'navy' },
};

function formatValor(v?: number) {
  if (!v || v === 0) return 'Gratuito';
  return `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}

function formatDataCurso(d?: string | null) {
  if (!d) return '';
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
}

/** Cards dos próximos cursos/eventos na home. */
export function UpcomingCourses() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listCursos()
      .then((lista) =>
        setCursos(lista.filter((c) => c.status !== 'encerrado').slice(0, 3))
      )
      .finally(() => setLoading(false));
  }, []);

  return (
    <Section tone="navy">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader
          light
          eyebrow="Agenda da categoria"
          title="Próximos cursos e eventos"
          subtitle="Capacitação e atualização para farmacêuticos, presenciais e online."
        />
        <Link to="/cursos" className="mb-10 shrink-0">
          <Button variant="white" size="sm">
            Ver agenda completa <IconArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {cursos.map((c) => {
            const st = statusLabel[c.status];
            return (
              <Link key={c.id} to={`/cursos/${c.id}`}>
                <Card className="h-full flex flex-col bg-white">
                  <CardBody className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between">
                      <Badge tone={st.tone}>{st.text}</Badge>
                      {c.modalidade === 'online' && (
                        <span className="text-xs font-bold uppercase text-navy-400">Online</span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-lg uppercase leading-snug text-navy-900">
                      {c.titulo}
                    </h3>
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
                        Inscreva-se <IconArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </CardBody>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </Section>
  );
}