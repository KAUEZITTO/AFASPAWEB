import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { resetPassword } from '@/lib/api/auth';

const schema = z.object({ email: z.string().email('E-mail inválido') });
type Form = z.infer<typeof schema>;

/** Tela "Esqueci minha senha". */
export function RecuperarSenhaPage() {
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Form>({ resolver: zodResolver(schema) });

  async function onSubmit(data: Form) {
    try {
      await resetPassword(data.email);
      setEnviado(true);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao solicitar recuperação.');
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-navy-950">
      <div className="container-site flex flex-1 flex-col items-center justify-center py-16">
        <Link to="/" aria-label="Voltar ao início" className="mb-8">
          <Logo />
        </Link>

        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
          <h1 className="font-display text-2xl uppercase text-navy-900">Recuperar senha</h1>
          <p className="mt-2 text-sm text-navy-300">
            Informe seu e-mail e enviaremos um link para redefinir sua senha.
          </p>

          {enviado ? (
            <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center">
              <p className="font-bold text-emerald-700">Link enviado!</p>
              <p className="mt-1 text-sm text-emerald-700/80">
                Verifique sua caixa de entrada (e o spam) para redefinir a senha.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
              <Input label="E-mail" type="email" required placeholder="voce@email.com" error={errors.email?.message} {...register('email')} />
              {erro && <p className="text-sm font-semibold text-red-600">{erro}</p>}
              <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
                {isSubmitting ? 'Enviando...' : 'Enviar link de recuperação'}
              </Button>
            </form>
          )}

          <div className="mt-6 text-center text-sm">
            <Link to="/login" className="font-bold text-magenta-600 hover:underline">
              Voltar ao login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}