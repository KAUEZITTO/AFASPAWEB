import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { signIn } from '@/lib/api/auth';
import { useAuth } from './AuthContext';

const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  senha: z.string().min(6, 'Senha incorreta'),
});
type LoginForm = z.infer<typeof loginSchema>;

/** Tela de login da área do associado. */
export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { refresh } = useAuth();
  const [erro, setErro] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(data: LoginForm) {
    try {
      await signIn(data.email, data.senha);
      await refresh();
      const destino = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;
      // Admin vai para o painel admin; associado vai para o dashboard
      navigate(destino ?? (data.email.toLowerCase().includes('admin') ? '/admin' : '/painel'));
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível entrar.');
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-navy-950">
      <div className="container-site flex flex-1 flex-col items-center justify-center py-16">
        <Link to="/" aria-label="Voltar ao início" className="mb-8">
          <Logo />
        </Link>

        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
          <h1 className="font-display text-2xl uppercase text-navy-900">Área do Associado</h1>
          <p className="mt-2 text-sm text-navy-300">
            Entre com o e-mail e senha cadastrados na associação.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
            <Input label="E-mail" type="email" required placeholder="voce@email.com" error={errors.email?.message} {...register('email')} />
            <Input label="Senha" type="password" required placeholder="Sua senha" error={errors.senha?.message} {...register('senha')} />

            {erro && <p className="text-sm font-semibold text-red-600">{erro}</p>}

            <div className="text-right">
              <Link to="/recuperar-senha" className="text-sm font-bold text-magenta-600 hover:underline">
                Esqueci minha senha
              </Link>
            </div>

            <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <div className="mt-6 border-t border-navy-100 pt-5 text-center text-sm">
            <p className="text-navy-300">Ainda não é associado?</p>
            <Link to="/associe-se" className="mt-1 inline-block font-bold text-magenta-600 hover:underline">
              Associe-se à AFASPA
            </Link>
          </div>

          {import.meta.env.DEV && (
            <div className="mt-6 rounded-xl bg-navy-50 p-4 text-xs text-navy-400">
              <strong>Modo demonstração:</strong> entre com qualquer e-mail (use{' '}
              <code>admin@afaspa.org</code> para acesso administrativo) e qualquer senha.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}