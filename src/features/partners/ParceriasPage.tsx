import { useEffect, useState } from 'react';
import { PageHeader } from '@/components/lib/PageHeader';
import { Seo } from '@/components/lib/Seo';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardBody } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { IconArrowRight } from '@/components/ui/icons';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { listParceiros, enviarPropostaParceria } from '@/lib/api/partners';
import type { Parceiro } from '@/lib/supabase/types';
import { useAuth } from '@/features/auth/AuthContext';

// Esquema do formulário "Quero ser parceiro"
const propostaSchema = z.object({
  nome: z.string().min(3, 'Informe seu nome'),
  email: z.string().email('E-mail inválido'),
  empresa: z.string().optional(),
  mensagem: z.string().min(10, 'Conte um pouco sobre a parceria desejada'),
});
type PropostaForm = z.infer<typeof propostaSchema>;

/** Página de parcerias/benefícios. */
export function ParceriasPage() {
  const [parceiros, setParceiros] = useState<Parceiro[]>([]);
  const [loading, setLoading] = useState(true);
  const { session } = useAuth();
  const [enviado, setEnviado] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PropostaForm>({ resolver: zodResolver(propostaSchema) });

  useEffect(() => {
    listParceiros()
      .then(setParceiros)
      .finally(() => setLoading(false));
  }, []);

  async function onSubmit(data: PropostaForm) {
    await enviarPropostaParceria(data);
    setEnviado(true);
  }

  // Parceiros comuns (todos) vs. exclusivos para associado
  const gerais = parceiros.filter((p) => !p.exclusivo_associado);
  const exclusivos = parceiros.filter((p) => p.exclusivo_associado);

  const cardParceiro = (p: Parceiro) => (
    <Card key={p.id} className="h-full flex flex-col">
      <CardBody className="flex flex-1 flex-col">
        <div className="flex items-center gap-4">
          {p.logo_url ? (
            <img src={p.logo_url} alt={p.nome} className="h-12 w-12 rounded-xl object-contain" loading="lazy" />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-magenta-50 font-display text-lg uppercase text-magenta-600">
              {p.nome.charAt(0)}
            </span>
          )}
          <div>
            <h3 className="font-display text-base uppercase text-navy-900">{p.nome}</h3>
            {p.categoria && <p className="text-xs font-bold uppercase text-magenta-600">{p.categoria}</p>}
          </div>
        </div>
        {p.descricao && <p className="mt-3 text-sm text-navy-300">{p.descricao}</p>}
        {p.beneficios && (
          <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
            {p.beneficios}
          </p>
        )}
        {p.site_url && (
          <a
            href={p.site_url}
            target="_blank"
            rel="noopener noreferrer"
            className="arrow-link mt-auto pt-3"
          >
            Acessar parceiro <IconArrowRight className="h-4 w-4" />
          </a>
        )}
      </CardBody>
    </Card>
  );

  return (
    <>
      <Seo
        title="Parcerias e Benefícios | AFASPA"
        description="Convênios com óticas, laboratórios, serviços jurídicos e parceiros exclusivos para associados da AFASPA."
      />
      <PageHeader
        eyebrow="Vantagens"
        title="Parcerias e Benefícios"
        subtitle="Convênios e parceiros que trazem descontos e serviços especiais para a categoria."
      />

      <Section>
        <SectionHeader
          eyebrow="Convênios"
          title="Parceiros da AFASPA"
          subtitle={session ? 'Confira os descontos disponíveis.' : 'Faça login na área do associado para ver condições exclusivas.'}
        />
        {loading ? (
          <Spinner />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gerais.map(cardParceiro)}
          </div>
        )}
      </Section>

      {exclusivos.length > 0 && (
        <Section tone="light">
          <SectionHeader eyebrow="Somente para associados" title="Benefícios exclusivos" />
          <div className="grid gap-6 sm:grid-cols-2">{exclusivos.map(cardParceiro)}</div>
        </Section>
      )}

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Seja nosso parceiro"
              title="Quero ser parceiro"
              subtitle="Empresas e profissionais interessados em oferecer benefícios aos associados da AFASPA: entre em contato."
            />
          </div>
          <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
            {enviado ? (
              <div className="rounded-xl bg-emerald-50 p-6 text-center">
                <p className="font-bold text-emerald-700">Proposta enviada com sucesso!</p>
                <p className="mt-1 text-sm text-emerald-700/80">
                  Nossa equipe retornará em breve. Obrigado pelo interesse.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <Input label="Nome" required placeholder="Seu nome" error={errors.nome?.message} {...register('nome')} />
                <Input label="E-mail" type="email" required placeholder="voce@empresa.com" error={errors.email?.message} {...register('email')} />
                <Input label="Empresa" placeholder="Nome da empresa" error={errors.empresa?.message} {...register('empresa')} />
                <Textarea label="Mensagem" required placeholder="Conte sobre a parceria desejada..." error={errors.mensagem?.message} {...register('mensagem')} />
                <Button type="submit" disabled={isSubmitting} className="w-full" size="lg">
                  {isSubmitting ? 'Enviando...' : 'Enviar proposta'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}