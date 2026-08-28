import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea, Select } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';

const schema = z.object({
  tipo: z.string().min(3, 'Escolha o tipo'),
  descricao: z.string().min(10, 'Descreva o que precisa'),
});
type Form = z.infer<typeof schema>;

const TIPOS = [
  'Comunicado de ausência',
  'Declaração de associado',
  'Declaração de quitação',
  '2ª via de documentos',
  'Outros',
];

/** Comunicado de ausência e solicitação de documentos à associação. */
export function DocumentosPage() {
  const [enviado, setEnviado] = useState(false);
  const [solicitacoes, setSolicitacoes] = useState<{ id: string; tipo: string; descricao: string; criado_em: string }[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Form>({ resolver: zodResolver(schema) });

  function onSubmit(data: Form) {
    // Em produção: inserir em solicitacoes_documentos com user_id = session.user.id
    setSolicitacoes((s) => [
      { id: String(Date.now()), tipo: data.tipo, descricao: data.descricao, criado_em: new Date().toISOString() },
      ...s,
    ]);
    setEnviado(true);
    setTimeout(() => setEnviado(false), 2500);
  }

  return (
    <>
      <Seo title="Documentos | AFASPA" />
      <h1 className="font-display text-2xl uppercase text-navy-900">Documentos</h1>
      <p className="mt-2 text-navy-300">
        Solicite comunicados de ausência, declarações e outros documentos à associação
        (serviço inspirado no "CRF em Casa").
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <Card>
          <CardBody>
            <h2 className="font-display text-base uppercase text-navy-900">Nova solicitação</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4" noValidate>
              <Select label="Tipo de documento" required error={errors.tipo?.message} {...register('tipo')}>
                <option value="">Selecione...</option>
                {TIPOS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </Select>
              <Textarea label="Descrição" required placeholder="Explique o que você precisa..." error={errors.descricao?.message} {...register('descricao')} />
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Enviar solicitação'}
              </Button>
              {enviado && (
                <p className="rounded-xl bg-emerald-50 p-3 text-sm font-bold text-emerald-700">
                  Solicitação registrada! A secretaria responderá em breve.
                </p>
              )}
            </form>
          </CardBody>
        </Card>

        {/* Lista de solicitações */}
        <Card>
          <CardBody>
            <h2 className="font-display text-base uppercase text-navy-900">Minhas solicitações</h2>
            {solicitacoes.length === 0 ? (
              <p className="mt-4 text-sm text-navy-300">
                Nenhuma solicitação. Suas solicitações aparecerão aqui com o status de atendimento.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {solicitacoes.map((s) => (
                  <li key={s.id} className="rounded-xl border border-navy-100 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-navy-800">{s.tipo}</p>
                      <Badge tone="amber">Pendente</Badge>
                    </div>
                    <p className="mt-1 text-sm text-navy-300">{s.descricao}</p>
                    <p className="mt-1 text-xs text-navy-400">{new Date(s.criado_em).toLocaleDateString('pt-BR')}</p>
                  </li>
                ))}
              </ul>
            )}
          </CardBody>
        </Card>
      </div>
    </>
  );
}