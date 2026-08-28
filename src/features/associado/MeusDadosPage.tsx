import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/features/auth/AuthContext';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const schema = z.object({
  nome: z.string().min(3, 'Nome inválido'),
  telefone: z.string().min(8, 'Telefone inválido'),
  cidade: z.string().optional(),
  endereco: z.string().optional(),
});
type DadosForm = z.infer<typeof schema>;

/** Meus dados: edição de cadastro e foto de perfil. */
export function MeusDadosPage() {
  const { associado } = useAuth();
  const [salvo, setSalvo] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DadosForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: associado?.nome ?? '',
      telefone: associado?.telefone ?? '',
      cidade: associado?.cidade ?? '',
      endereco: associado?.endereco ?? '',
    },
  });

  function onSubmit(_data: DadosForm) {
    // Em produção: atualizar na tabela `associados` (editar_associado em lib/api)
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2500);
  }

  return (
    <>
      <Seo title="Meus dados | AFASPA" />
      <h1 className="font-display text-2xl uppercase text-navy-900">Meus dados</h1>
      <p className="mt-2 text-navy-300">Atualize suas informações cadastrais e foto de perfil.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Foto de perfil */}
        <Card>
          <CardBody className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-hero-pattern font-display text-3xl uppercase text-white">
              {associado?.nome?.charAt(0) ?? 'F'}
            </div>
            <h2 className="mt-4 font-display text-base uppercase text-navy-900">Foto de perfil</h2>
            <p className="mt-1 text-sm text-navy-300">
              Em produção: upload para o Storage do Supabase.
            </p>
            <Button variant="outline" size="sm" className="mt-4" disabled>
              Enviar foto
            </Button>
          </CardBody>
        </Card>

        {/* Formulário de edição */}
        <Card className="lg:col-span-2">
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2" noValidate>
              <div className="sm:col-span-2">
                <Input label="Nome completo" required error={errors.nome?.message} {...register('nome')} />
              </div>
              <Input label="E-mail (fixo)" disabled value={associado?.email_login ?? ''} />
              <Input label="Telefone/WhatsApp" required error={errors.telefone?.message} {...register('telefone')} />
              <Input label="Cidade" error={errors.cidade?.message} {...register('cidade')} />
              <Input label="Endereço" error={errors.endereco?.message} {...register('endereco')} />
              {salvo && (
                <p className="sm:col-span-2 rounded-xl bg-emerald-50 p-3 text-sm font-bold text-emerald-700">
                  Dados salvos com sucesso!
                </p>
              )}
              <div className="sm:col-span-2">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Salvando...' : 'Salvar alterações'}
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </>
  );
}