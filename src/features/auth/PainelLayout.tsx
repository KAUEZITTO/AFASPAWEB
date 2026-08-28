import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Logo } from '@/components/ui/Logo';
import { IconUser, IconCard, IconCalendar, IconDoc, IconShield, IconHeart, IconLogout, IconMenu } from '@/components/ui/icons';
import { useState } from 'react';
import { cn } from '@/lib/utils';

// Navegação da área do associado
const MENU = [
  { to: '/painel', label: 'Visão geral', icon: IconUser, end: true },
  { to: '/painel/meus-dados', label: 'Meus dados', icon: IconUser },
  { to: '/painel/carteirinha', label: 'Carteirinha digital', icon: IconCard },
  { to: '/painel/meus-cursos', label: 'Meus cursos', icon: IconCalendar },
  { to: '/painel/documentos', label: 'Documentos', icon: IconDoc },
  { to: '/painel/beneficios', label: 'Benefícios', icon: IconHeart },
  { to: '/painel/juridico', label: 'Área jurídica', icon: IconShield },
];

/**
 * Layout da área do associado (após login): barra lateral + conteúdo.
 * Responsivo: vira menu compacto no mobile.
 */
export function PainelLayout() {
  const { associado, logout, isAdmin } = useAuth();
  const [menuAberto, setMenuAberto] = useState(false);

  const links = (
    <nav aria-label="Menu do associado" className="flex flex-col gap-1">
      {MENU.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={() => setMenuAberto(false)}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-colors',
              isActive ? 'bg-white/10 text-magenta-300' : 'text-navy-100 hover:bg-white/10'
            )
          }
        >
          <item.icon className="h-5 w-5 shrink-0" />
          {item.label}
        </NavLink>
      ))}
      {isAdmin && (
        <NavLink
          to="/admin"
          onClick={() => setMenuAberto(false)}
          className="flex items-center gap-3 rounded-xl bg-magenta-600 px-4 py-3 text-sm font-bold text-white hover:bg-magenta-700"
        >
          <IconShield className="h-5 w-5 shrink-0" /> Painel Admin
        </NavLink>
      )}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-navy-50">
      {/* Sidebar desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-950 p-4 text-white lg:flex">
        <NavLink to="/" className="mb-8 flex justify-center pt-2">
          <Logo />
        </NavLink>
        {links}
        <div className="mt-auto space-y-3 border-t border-white/10 pt-4">
          <p className="px-2 text-sm font-bold">{associado?.nome ?? 'Associado'}</p>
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