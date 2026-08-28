// ============================================================
//  SERVIÇO DE AUTENTICAÇÃO (Supabase Auth com modo demo)
// ============================================================
import { db, IS_MOCK } from '@/lib/supabase/client';
import type { AssociadoComUser } from '@/lib/supabase/types';

export interface Autenticado {
  user: { id: string; email?: string; nome?: string };
}

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

/* ---------- MODO DEMONSTRAÇÃO (sem Supabase) ---------- */
// Simula um usuário logado armazenado no navegador para testes do visual.
const MOCK_KEY = 'afaspa_demo_user';

function mockLogin(email: string, nome: string, admin: boolean) {
  const user = { id: 'demo-' + Date.now(), email, nome };
  localStorage.setItem(
    MOCK_KEY,
    JSON.stringify({ ...user, papel: admin ? 'admin' : 'associado' })
  );
  return user;
}

export function mockGetUser(): Autenticado | null {
  const raw = localStorage.getItem(MOCK_KEY);
  if (!raw) return null;
  try {
    const u = JSON.parse(raw);
    return { user: { id: u.id, email: u.email, nome: u.nome } };
  } catch {
    return null;
  }
}

/* ---------- API pública de autenticação ---------- */

/** Login por e-mail/senha. Em modo demo, qualquer credencial entra. */
export async function signIn(email: string, senha: string): Promise<Autenticado> {
  if (IS_MOCK) {
    await delay();
    const isAdmin = email.toLowerCase().includes('admin');
    mockLogin(email, email.split('@')[0], isAdmin);
    return { user: { id: 'demo', email, nome: email.split('@')[0] } };
  }
  const { data, error } = await db.auth.signInWithPassword({
    email,
    password: senha,
  });
  if (error) throw new Error(error.message);
  return {
    user: { id: data.user.id, email: data.user.email ?? '' },
  } as Autenticado;
}

/** Cadastro de usuário (não permite login direto - aprovado pelo admin depois). */
export async function signUpNovo(
  email: string,
  senha: string,
  nome: string
): Promise<void> {
  const { error } = await db.auth.signUp({
    email,
    password: senha,
    options: { data: { nome } },
  });
  if (error) throw new Error(error.message);
}

/** Recuperação de senha ('Esqueci minha senha'). */
export async function resetPassword(email: string): Promise<void> {
  if (IS_MOCK) {
    await delay();
    console.info('[mock] link de recuperação enviado para', email);
    return;
  }
  const { error } = await db.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/login`,
  });
  if (error) throw new Error(error.message);
}

/** Encerra a sessão. */
export async function signOut(): Promise<void> {
  if (IS_MOCK) {
    localStorage.removeItem(MOCK_KEY);
    return;
  }
  await db.auth.signOut();
}

/** Devolve a sessão atual (e dados básicos do usuário). */
export async function getSession(): Promise<Autenticado | null> {
  if (IS_MOCK) return mockGetUser();
  const { data } = await db.auth.getSession();
  if (!data.session?.user) return null;
  return { user: { id: data.session.user.id, email: data.session.user.email ?? '' } };
}

/** Dados completos do associado (junta auth + tabela associados). */
export async function getAssociadoAtual(
  userId?: string
): Promise<AssociadoComUser | null> {
  if (IS_MOCK) {
    const u = mockGetUser();
    const admin = u?.user.email?.toLowerCase().includes('admin');
    return {
      id: u?.user.id,
      user_id: u?.user.id,
      nome: admin ? 'Admin Demo' : 'Farmacêutico(a) Associado Demo',
      email: u?.user.email ?? '',
      email_login: u?.user.email,
      cpf: '000.000.000-00',
      numero_crf: 'CRF-PA 0000',
      telefone: '(91) 99999-0000',
      cidade: 'Belém',
      uf: 'PA',
      status: 'ativo',
      matricula: admin ? 'ADM-0001' : 'ASS-1001',
    };
  }
  if (!userId) return null;
  const { data, error } = await db
    .from('associados')
    .select('*')
    .eq('user_id', userId)
    .single();
  if (error) return null;
  return (data ?? null) as AssociadoComUser | null;
}