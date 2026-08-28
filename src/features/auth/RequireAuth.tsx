import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Spinner } from '@/components/ui/Spinner';

interface RequireAuthProps {
  /** se true, exige que o usuário seja administrador */
  admin?: boolean;
}

/**
 * Protege rotas: redireciona para /login se não estiver logado,
 * e para /painel se for rota de admin sem permissão.
 */
export function RequireAuth({ admin = false }: RequireAuthProps) {
  const { session, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-50">
        <Spinner />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (admin && !isAdmin) {
    return <Navigate to="/painel" replace />;
  }

  return <Outlet />;
}