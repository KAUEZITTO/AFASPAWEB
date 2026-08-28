import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { IconMenu, IconX, IconUser } from '@/components/ui/icons';
import { signOut, getSession, type Autenticado } from '@/lib/api/auth';
import { cn } from '@/lib/utils';

// Menu institucional (estrutura inspirada no CRF-PA para navegação)
const NAV_ITEMS = [
  { to: '/', label: 'Início' },
  { to: '/institucional', label: 'Institucional' },
  { to: '/noticias', label: 'Notícias' },
  { to: '/cursos', label: 'Cursos e Eventos' },
  { to: '/parcerias', label: 'Parcerias' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/contato', label: 'Contato' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<Autenticado | null>(null);
  const navigate = useNavigate();

  // Carrega a sessão ao montar (para mostrar "Meu Painel" em vez de login)
  useEffect(() => {
    let mounted = true;
    getSession().then((s) => mounted && setSession(s));
    return () => {
      mounted = false;
    };
  }, []);

  // Trava o scroll quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleLogout = async () => {
    await signOut();
    setSession(null);
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 text-white shadow-lg backdrop-blur">
      <div className="container-site flex items-center justify-between gap-4 py-3">
        {/* Logo */}
        <Link to="/" aria-label="Página inicial AFASPA" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
{/* Navegação desktop */}
        <nav aria-label="Navegação principal" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors hover:bg-white/10 hover:text-magenta-300',
                      isActive ? 'text-magenta-300' : 'text-white'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Ações */}
        <div className="hidden items-center gap-2 xl:flex">
          {session ? (
            <>
              <Link
                to={session.user.email?.toLowerCase().includes('admin') ? '/admin' : '/painel'}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-white/30 px-4 text-sm font-bold uppercase text-white hover:border-white"
              >
                <IconUser className="h-4 w-4" /> Meu Painel
              </Link>
              <button
                onClick={handleLogout}
                className="min-h-[44px] rounded-xl px-3 text-sm font-bold uppercase text-navy-200 hover:text-magenta-300"
              >
                Sair
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-white/30 px-4 text-sm font-bold uppercase text-white hover:border-white"
            >
              <IconUser className="h-4 w-4" /> Área do Associado
            </Link>
          )}
          <Link to="/associe-se">
            <Button size="md" className="whitespace-nowrap">Associe-se</Button>
          </Link>
        </div>

        {/* Botão hambúrguer (mobile/tablet) */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-xl text-white hover:bg-white/10 xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <IconX className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu mobile expandido */}
      {open && (
        <nav aria-label="Menu mobile" className="xl:hidden">
          <div className="container-site flex max-h-[calc(100vh-70px)] flex-col gap-1 overflow-y-auto pb-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'min-h-[48px] items-center rounded-xl px-4 py-3 text-base font-bold uppercase tracking-wide',
                    isActive ? 'bg-white/10 text-magenta-300' : 'text-white hover:bg-white/10'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
              {session ? (
                <>
                  <Link
                    to={session.user.email?.toLowerCase().includes('admin') ? '/admin' : '/painel'}
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white/10 px-4 py-3 text-base font-bold uppercase text-white"
                  >
                    <IconUser className="mr-2 h-5 w-5" /> Meu Painel
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="min-h-[48px] rounded-xl border border-white/20 px-4 py-3 text-base font-bold uppercase text-navy-100"
                  >
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-white/10 px-4 py-3 text-base font-bold uppercase text-white"
                  >
                    <IconUser className="mr-2 h-5 w-5" /> Área do Associado
                  </Link>
                  <Link to="/associe-se" onClick={() => setOpen(false)}>
                    <Button size="lg" variant="primary" className="w-full">Associe-se</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}