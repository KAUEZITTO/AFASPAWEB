import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { IconShield } from '@/components/ui/icons';

const schema = z.object({
  titulo: z.string().min(3, 'Informe um título'),
  area: z.string().min(3, 'Escolha a área'),
  descricao: z.string().min(10, 'Descreva a situação'),
});
type Form = z.infer<typeof schema>;

type Solic = { id: string; titulo: string; area: string; descricao: string; status: string; criado_em: string };

const AREAS = ['Trabalhista', 'Previdenciária', 'Cível', 'Defesa profissional', 'Contratos', 'Ouvidoria/outros'];

const mapaStatus = (s: string) => {
  if (s === 'resolvida') return { label: 'Resolvida', tone: 'green' as const };
  if (s === 'em_atendimento') return { label: 'Em atendimento', tone: 'amber' as const };
  return { label: 'Aberta', tone: 'magenta' as const };
};

/** Área jurídica: solicitar orientação e acompanhar solicitações. */
export function JuridicoPage() {
  const [solicitacoes, setSolicitacoes] = useState<Solic[]>([]);
  const [enviado, setEnviado] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Form>({ resolver: zodResolver(schema) });

  function onSubmit(data: Form) {
    setSolicitacoes((s) => [
      { id: String(Date.now()), ...data, status: 'aberta', criado_em: new Date().toISOString() },
      ...s,
    ]);
    setEnviado(true);
    setTimeout(() => setEnviado(false), 2500);
  }

  return (
    <>
      <Seo title="Área jurídica | AFASPA" />
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-magenta-50 text-magenta-600">
          <IconShield className="h-6 w-6" />
        </span>
        <div>
          <h1 className="font-display text-2xl uppercase text-navy-900">Área jurídica</h1>
          <p className="text-sm text-navy-300">Orientação jurídica exclusiva para associados.</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardBody>
            <h2 className="font-display text-base uppercase text-navy-900">Nova solicitação de orientação</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4" noValidate>
              <Input label="Título" required placeholder="Ex.: Dúvida sobre piso salarial" error={errors.titulo?.message} {...register('titulo')} />
              <Select label="Área" required error={errors.area?.message} {...register('area')}>
                <option value="">Selecione...</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </Select>
              <Textarea label="Descreva sua situação" required placeholder="Conte o máximo de detalhes possível..." error={errors.descricao?.message} {...register('descricao')} />
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Enviar solicitação'}
              </Button>
              {enviado && (
                <p className="rounded-xl bg-emerald-50 p-3 text-sm font-bold text-emerald-700">
                  Solicitação registrada! Nossa equipe jurídica analisará o caso.
                </p>
              )}
            </form>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2 className="font-display text-base uppercase text-navy-900">Acompanhar solicitações</h2>
            {solicitacoes.length === 0 ? (
              <p className="mt-4 text-sm text-navy-300">
                Você ainda não tem solicitações jurídicas. As solicitações e suas respostas
                aparecerão aqui.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {solicitacoes.map((s) => {
                  const st = mapaStatus(s.status);
                  return (
                    <li key={s.id} className="rounded-xl border border-navy-100 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-bold text-navy-800">{s.titulo}</p>
                        <span className={`badge ${
                          st.tone === 'green' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : st.tone === 'amber' ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-magenta-50 text-magenta-700 border border-magenta-200'
                        }`}>{st.label}</span>
                      </div>
                      <p className="mt-1 text-xs font-bold uppercase text-navy-400">{s.area}</p>
                      <p className="mt-1 text-sm text-navy-300">{s.descricao}</p>
                      <p className="mt-1 text-xs text-navy-400">{new Date(s.criado_em).toLocaleDateString('pt-BR')}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardBody>
        </Card>
      </div>
    </>
  );
}