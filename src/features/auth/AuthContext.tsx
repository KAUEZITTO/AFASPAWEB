// ============================================================
//  Contexto de autenticação global.
//  Fornece a sessão atual e dados do associado para a árvore de
//  componentes (login/logout, header, dashboard, proteção de rotas).
// ============================================================
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  getSession,
  signOut as apiSignOut,
  getAssociadoAtual,
  type Autenticado,
} from '@/lib/api/auth';
import type { AssociadoComUser } from '@/lib/supabase/types';

interface AuthContextValue {
  /** Usuário autenticado (null = deslogado). */
  session: Autenticado | null;
  /** Dados cadastrais do associado (pode ser null até carregar). */
  associado: AssociadoComUser | null;
  /** true enquanto a sessão ainda está sendo carregada. */
  loading: boolean;
  /** true se o usuário atual é admin. */
  isAdmin: boolean;
  /** Recarrega a sessão (após login, por exemplo). */
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Autenticado | null>(null);
  const [associado, setAssociado] = useState<AssociadoComUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const s = await getSession();
    setSession(s);
    if (s?.user.id) {
      const a = await getAssociadoAtual(s.user.id);
      setAssociado(a);
    } else {
      setAssociado(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const logout = useCallback(async () => {
    await apiSignOut();
    setSession(null);
    setAssociado(null);
  }, []);

  const isAdmin = useMemo(
    () => session?.user.email?.toLowerCase().includes('admin') === true,
    [session]
  );

  const value = useMemo(
    () => ({ session, associado, loading, isAdmin, refresh, logout }),
    [session, associado, loading, isAdmin, refresh, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Hook para acessar o contexto de autenticação. */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>');
  return ctx;
}