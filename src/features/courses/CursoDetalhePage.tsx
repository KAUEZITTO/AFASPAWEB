import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Seo } from '@/components/lib/Seo';
import { Spinner } from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Badge';
import { Input, Select } from '@/components/ui/Input';
import { IconCalendar, IconClock, IconPin, IconArrowRight, IconCheck } from '@/components/ui/icons';
import { getCurso, inscreverNoCurso } from '@/lib/api/courses';
import { useAuth } from '@/features/auth/AuthContext';
import type { Curso } from '@/lib/supabase/types';

// Esquema de validação da inscrição (Zod)
const inscricaoSchema = z.object({
  nome: z.string().min(3, 'Informe seu nome completo'),
  cpf: z.string().min(11, 'Informe um CPF válido').max(14),
  email: z.string().email('E-mail inválido'),
  telefone: z.string().min(8, 'Telefone inválido'),
  numero_crf: z.string().optional(),
  is_associado: z.boolean(),
});
type InscricaoForm = z.infer<typeof inscricaoSchema>;

function formatValor(v?: number) {
  if (!v || v === 0) return 'Gratuito';
  return `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
}

/** Página de detalhe do curso + formulário de inscrição. */
export function CursoDetalhePage() {
  const { id } = useParams<{ id: string }>();
  const { session, associado } = useAuth();
  const [curso, setCurso] = useState<Curso | null>(null);
  const [vagasRestantes, setVagasRestantes] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [enviado, setEnviado] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InscricaoForm>({
    resolver: zodResolver(inscricaoSchema),
    defaultValues: {
      nome: associado?.nome ?? '',
      email: associado?.email_login ?? session?.user.email ?? '',
      telefone: associado?.telefone ?? '',
      numero_crf: associado?.numero_crf ?? '',
      is_associado: !!session,
    },
  });

  useEffect(() => {
    if (!id) return;
    getCurso(id)
      .then((c) => {
        setCurso(c);
        if (c?.vagas) setVagasRestantes(c.vagas);
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function onSubmit(data: InscricaoForm) {
    if (!curso) return;
    await inscreverNoCurso({
      curso_id: curso.id,
      user_id: session?.user.id ?? null,
      ...data,
    });
    setVagasRestantes((v) => (v === null ? v : Math.max(0, v - 1)));
    setEnviado(true);
  }

  if (loading) return <div className="container-site py-16"><Spinner /></div>;

  if (!curso) {
    return (
      <div className="container-site py-24 text-center">
        <h1 className="font-display text-3xl text-navy-900">Curso não encontrado</h1>
        <Link to="/cursos" className="mt-6 inline-block font-bold text-magenta-600 hover:underline">
          Voltar para cursos e eventos
        </Link>
      </div>
    );
  }

  const dataInicio = curso.data_inicio
    ? new Date(curso.data_inicio + 'T00:00:00').toLocaleDateString('pt-BR')
    : 'A definir';

  return (
    <>
      <Seo title={`${curso.titulo} | AFASPA`} description={curso.descricao} />
      <div className="container-site max-w-5xl py-12 sm:py-16">
        <Link to="/cursos" className="inline-flex items-center gap-2 font-bold text-magenta-600 hover:underline">
          <IconArrowRight className="h-4 w-4 rotate-180" /> Voltar para cursos e eventos
        </Link>

        <Badge
          tone={curso.status === 'aberto' ? 'green' : curso.status === 'em_breve' ? 'magenta' : 'navy'}
          className="mt-6"
        >
          {curso.status === 'aberto' ? 'Inscrições abertas' : curso.status === 'em_breve' ? 'Em breve' : 'Encerrado'}
        </Badge>
        <h1 className="mt-3 font-display text-3xl uppercase leading-tight text-navy-900 sm:text-4xl">
          {curso.titulo}
        </h1>
        <p className="mt-2 font-semibold text-magenta-600">{curso.professor}</p>

        {/* Resumo de informações */}
        <div className="mt-8 grid gap-4 rounded-2xl bg-navy-50 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: IconCalendar, label: 'Data', value: dataInicio },
            { icon: IconClock, label: 'Horário', value: curso.horario ?? 'A definir' },
            { icon: IconPin, label: 'Local', value: curso.local ?? (curso.modalidade === 'online' ? 'Online' : 'A definir') },
            { icon: null, label: 'Investimento', value: formatValor(curso.valor) },
          ].map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              {item.icon && <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-magenta-500" />}
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-navy-400">{item.label}</p>
                <p className="mt-0.5 font-bold text-navy-800">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Carga horária e vagas */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm font-bold text-navy-700">
          {curso.carga_horaria && <span>Carga horária: {curso.carga_horaria}</span>}
          {curso.vagas && <span>Vagas: {vagasRestantes ?? curso.vagas}</span>}
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-5">
          {/* Descrição */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xl uppercase text-navy-900">Sobre o curso</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-navy-300">
              {curso.descricao}
            </p>
          </div>

          {/* Formulário de inscrição */}
          <div className="h-fit rounded-2xl border border-navy-100 bg-white p-6 shadow-soft lg:col-span-2">
            <h3 className="font-display text-lg uppercase text-navy-900">Inscreva-se</h3>

            {enviado ? (
              <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center">
                <IconCheck className="mx-auto h-10 w-10 text-emerald-600" />
                <p className="mt-3 font-bold text-emerald-700">Inscrição registrada!</p>
                <p className="mt-1 text-sm text-emerald-700/80">
                  Você receberá uma confirmação por e-mail com os próximos passos.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
                <Input label="Nome completo" required placeholder="Seu nome" error={errors.nome?.message} {...register('nome')} />
                <Input label="CPF" required placeholder="000.000.000-00" error={errors.cpf?.message} {...register('cpf')} />
                <Input label="E-mail" type="email" required placeholder="voce@email.com" error={errors.email?.message} {...register('email')} />
                <Input label="Telefone/WhatsApp" required placeholder="(91) 99999-0000" error={errors.telefone?.message} {...register('telefone')} />
                <Input label="Nº registro CRF (opcional)" placeholder="CRF-PA 0000" error={errors.numero_crf?.message} {...register('numero_crf')} />

                <Select label="Você é associado da AFASPA?" {...register('is_associado')}>
                  <option value="false">Não</option>
                  <option value="true">Sim, sou associado</option>
                </Select>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[48px] w-full rounded-xl bg-magenta-600 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-magenta-700 disabled:opacity-60"
                >
                  {isSubmitting ? 'Enviando...' : 'Confirmar inscrição'}
                </button>

                {session && (
                  <p className="text-xs text-navy-400">
                    Seus dados foram pré-preenchidos do seu cadastro de associado.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}