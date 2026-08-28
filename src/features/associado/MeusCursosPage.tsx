import { useEffect, useState } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { IconDownload } from '@/components/ui/icons';
import { listCursos, minhasInscricoes } from '@/lib/api/courses';
import { Spinner } from '@/components/ui/Spinner';
import type { Curso, InscricaoCurso } from '@/lib/supabase/types';

/** Histórico de inscrições em cursos/eventos + certificados. */
export function MeusCursosPage() {
  const { session } = useAuth();
  const [inscricoes, setInscricoes] = useState<InscricaoCurso[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([listCursos(), session ? minhasInscricoes(session.user.id) : Promise.resolve([])])
      .then(([c, i]) => {
        setCursos(c);
        setInscricoes(i);
      })
      .finally(() => setLoading(false));
  }, [session]);

  if (loading) return <div className="py-10"><Spinner /></div>;

  // Em modo demo sem inscrições, sugerimos cursos disponíveis
  const associadoItens = inscricoes.length > 0 ? inscricoes : [];

  return (
    <>
      <Seo title="Meus cursos | AFASPA" />
      <h1 className="font-display text-2xl uppercase text-navy-900">Meus cursos</h1>
      <p className="mt-2 text-navy-300">
        Acompanhe suas inscrições, eventos e certificados de participação.
      </p>

      {associadoItens.length === 0 ? (
        <div className="mt-8">
          <p className="text-navy-300">Você ainda não tem inscrições registradas.</p>
          <p className="mt-2 font-bold text-navy-700">Conheça os cursos disponíveis:</p>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {cursos
              .filter((c) => c.status !== 'encerrado')
              .map((c) => (
                <Card key={c.id}>
                  <CardBody>
                    <div className="flex items-center justify-between">
                      <Badge tone={c.status === 'aberto' ? 'green' : 'magenta'}>
                        {c.status === 'aberto' ? 'Aberto' : 'Em breve'}
                      </Badge>
                    </div>
                    <h2 className="mt-3 font-display text-base uppercase text-navy-900">{c.titulo}</h2>
                    <a
                      href={`/cursos/${c.id}`}
                      className="mt-3 inline-block rounded-xl bg-magenta-600 px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-magenta-700"
                    >
                      Inscrever-se
                    </a>
                  </CardBody>
                </Card>
              ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-4">
          {associadoItens.map((ins) => {
            const curso = cursos.find((c) => c.id === ins.curso_id);
            return (
              <Card key={ins.id}>
                <CardBody className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-display text-lg uppercase text-navy-900">{curso?.titulo ?? 'Curso'}</h2>
                    <p className="text-sm text-navy-300">Inscrito em: {new Date(ins.criado_em ?? '').toLocaleDateString('pt-BR')}</p>
                    <Badge tone={ins.status === 'confirmada' ? 'green' : 'amber'} className="mt-2">
                      {ins.status === 'confirmada' ? 'Confirmada' : 'Pendente'}
                    </Badge>
                  </div>
                  <Button variant="secondary" size="sm" disabled>
                    <IconDownload className="h-4 w-4" /> Certificado (em breve)
                  </Button>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}