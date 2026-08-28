import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

/**
 * Layout público padrão do site: header fixo + conteúdo + footer.
 * Usado pelas rotas públicas e pela área do associado.
 * Também aceita children direto (para páginas simples como o 404).
 */
export function Layout({ children }: { children?: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">{children ?? <Outlet />}</main>
      <Footer />
    </div>
  );
}