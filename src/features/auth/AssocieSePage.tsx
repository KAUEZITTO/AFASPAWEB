import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PageHeader } from '@/components/lib/PageHeader';
import { Seo } from '@/components/lib/Seo';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { IconCheck } from '@/components/ui/icons';
import { signUpNovo } from '@/lib/api/auth';
import { LEGACY_ASSOCIE_FORM } from '@/config';

// Benefícios de ser associado
const BENEFICIOS = [
  'Cursos e eventos com desconto exclusivo',
  'Assessoria jurídica trabalhista, previdenciária e cível',
  'Convênios com óticas, laboratórios e parceiros',
  'Carteirinha digital de associado',
  'Rede de contatos e valorização profissional',
  'Apoio social e ações da associação',
];

// Pré-cadastro de associação (senha validada + confirmação)
const associacaoSchema = z
  .object({
    nome: z.string().min(3, 'Informe seu nome completo'),
    email: z.string().email('E-mail inválido'),
    telefone: z.string().min(8, 'Telefone inválido'),
    cpf: z.string().min(11, 'CPF inválido'),
    numero_crf: z.string().min(3, 'Informe seu registro CRF'),
    senha: z.string().min(6, 'A senha deve ter pelo menos 6 caracteres'),
    confirmar: z.string(),
  })
  .refine((d) => d.senha === d.confirmar, {
    message: 'As senhas não conferem',
    path: ['confirmar'],
  });
type AssociacaoForm = z.infer<typeof associacaoSchema>;

/** Página "Associe-se": benefícios + formulário de pré-cadastro. */
export function AssocieSePage() {
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AssociacaoForm>({ resolver: zodResolver(associacaoSchema) });

  async function onSubmit(data: AssociacaoForm) {
    try {
      // Cria usuário (pendente até aprovação da secretaria) e registra dados
      await signUpNovo(data.email, data.senha, data.nome);
      setEnviado(true);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao enviar o cadastro.');
    }
  }

  return (
    <>
      <Seo
        title="Associe-se | AFASPA"
        description="Torne-se associado da AFASPA e tenha benefícios exclusivos: cursos, assessoria jurídica, convênios e muito mais."
      />
      <PageHeader
        eyebrow="Faça parte"
        title="Associe-se à AFASPA"
        subtitle="Valorize sua profissão e tenha uma rede de apoio completo."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Benefícios */}
          <div>
            <h2 className="font-display text-2xl uppercase text-navy-900">Benefícios de ser associado</h2>
            <ul className="mt-6 space-y-4">
              {BENEFICIOS.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <IconCheck className="h-4 w-4" />
                  </span>
                  <span className="text-navy-300">{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-navy-400">
              <strong className="text-navy-700">Como funciona?</strong> Envie o pré-cadastro
              abaixo. Nossa secretaria analisa e aprova o registro, liberando seu acesso à
              área do associado. Você será informado por e-mail.
            </p>
          </div>

          {/* Formulário de pré-cadastro */}
          <Card>
            <CardBody>
              <h3 className="font-display text-lg uppercase text-navy-900">Pré-cadastro</h3>
              {enviado ? (
                <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center">
                  <IconCheck className="mx-auto h-10 w-10 text-emerald-600" />
                  <p className="mt-3 font-bold text-emerald-700">Cadastro enviado!</p>
                  <p className="mt-1 text-sm text-emerald-700/80">
                    Aguarde a aprovação da secretaria. Assim que liberado, você receberá um
                    e-mail para ativar seu acesso.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
                  <Input label="Nome completo" required placeholder="Seu nome" error={errors.nome?.message} {...register('nome')} />
                  <Input label="E-mail" type="email" required placeholder="voce@email.com" error={errors.email?.message} {...register('email')} />
                  <Input label="Telefone/WhatsApp" required placeholder="(91) 99999-0000" error={errors.telefone?.message} {...register('telefone')} />
                  <Input label="CPF" required placeholder="000.000.000-00" error={errors.cpf?.message} {...register('cpf')} />
                  <Input label="Nº registro CRF" required placeholder="CRF-PA 0000" error={errors.numero_crf?.message} {...register('numero_crf')} />
                  <Input label="Crie uma senha" type="password" required placeholder="Mínimo 6 caracteres" error={errors.senha?.message} {...register('senha')} />
                  <Input label="Confirme a senha" type="password" required placeholder="Repita a senha" error={errors.confirmar?.message} {...register('confirmar')} />

                  {erro && <p className="text-sm font-semibold text-red-600">{erro}</p>}

                  <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
                    {isSubmitting ? 'Enviando...' : 'Enviar pré-cadastro'}
                  </Button>

                  <p className="text-xs text-navy-400">
                    Já tem cadastro?{' '}
                    <Link to="/login" className="font-bold text-magenta-600 hover:underline">
                      Fazer login
                    </Link>
                  </p>
                </form>
              )}

              <div className="mt-6 border-t border-navy-100 pt-5 text-center">
                <p className="text-xs text-navy-400">Prefere preencher pelo formulário atual?</p>
                <a
                  href={LEGACY_ASSOCIE_FORM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-bold text-magenta-600 hover:underline"
                >
                  Abrir Google Forms de associação →
                </a>
              </div>
            </CardBody>
          </Card>
        </div>
      </Section>
    </>
  );
}