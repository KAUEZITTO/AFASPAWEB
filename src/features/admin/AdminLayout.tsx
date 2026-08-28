import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { Logo } from '@/components/ui/Logo';
import { IconUsers, IconDoc, IconCalendar, IconHeart, IconMail, IconLogout, IconMenu, IconArrowRight } from '@/components/ui/icons';
import { useState } from 'react';
import { cn } from '@/lib/utils';

// Menu do painel administrativo
const MENU = [
  { to: '/admin', label: 'Associados (aprovação)', icon: IconUsers, end: true },
  { to: '/admin/noticias', label: 'Notícias', icon: IconDoc },
  { to: '/admin/cursos', label: 'Cursos e inscritos', icon: IconCalendar },
  { to: '/admin/parceiros', label: 'Parceiros', icon: IconHeart },
  { to: '/admin/mensagens', label: 'Mensagens de contato', icon: IconMail },
];

/** Layout do painel administrativo (acesso apenas de admin). */
export function AdminLayout() {
  const { logout, associado } = useAuth();
  const [menuAberto, setMenuAberto] = useState(false);

  const links = (
    <nav aria-label="Menu administrativo" className="flex flex-col gap-1">
      {MENU.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={() => setMenuAberto(false)}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-colors',
              isActive ? 'bg-magenta-600 text-white' : 'text-navy-100 hover:bg-white/10'
            )
          }
        >
          <item.icon className="h-5 w-5 shrink-0" />
          {item.label}
        </NavLink>
      ))}
      <NavLink
        to="/painel"
        onClick={() => setMenuAberto(false)}
        className="mt-2 flex items-center gap-3 rounded-xl border border-white/20 px-4 py-3 text-sm font-bold text-white hover:bg-white/10"
      >
        <IconArrowRight className="h-5 w-5 shrink-0 rotate-180" /> Ver área do associado
      </NavLink>
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-navy-50">
      {/* Sidebar desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-950 p-4 text-white lg:flex">
        <NavLink to="/" className="mb-8 flex justify-center pt-2">
          <Logo />
        </NavLink>
        <p className="mb-3 px-2 text-xs font-bold uppercase tracking-widest text-magenta-300">Painel administrativo</p>
        {links}
        <div className="mt-auto space-y-3 border-t border-white/10 pt-4">
          <p className="px-2 text-sm font-bold">{associado?.nome ?? 'Admin'}</p>
          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-navy-200 hover:bg-white/10"
          >
            <IconLogout className="h-5 w-5" /> Sair
          </button>
        </div>
      </aside>

      {/* Conteúdo */}
      <div className="flex-1">
        {/* Barra superior mobile */}
        <div className="flex items-center justify-between gap-3 bg-navy-950 p-4 text-white lg:hidden">
          <NavLink to="/">
            <Logo />
          </NavLink>
          <button
            onClick={() => setMenuAberto((v) => !v)}
            aria-label="Abrir menu"
            aria-expanded={menuAberto}
            className="flex h-11 w-11 items-center justify-center rounded-xl hover:bg-white/10"
          >
            <IconMenu className="h-6 w-6" />
          </button>
        </div>

        {menuAberto && (
          <div className="bg-navy-950 p-4 text-white lg:hidden">
            {links}
            <div className="mt-4 border-t border-white/10 pt-4">
              <button
                onClick={logout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-navy-200 hover:bg-white/10"
              >
                <IconLogout className="h-5 w-5" /> Sair
              </button>
            </div>
          </div>
        )}

        <main className="p-4 sm:p-8 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}