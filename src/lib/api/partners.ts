// ============================================================
//  Serviços de PARCEIROS / BENEFÍCIOS
// ============================================================
import { db, IS_MOCK } from '@/lib/supabase/client';
import { mockParceiros } from '@/lib/supabase/mockData';
import type { Parceiro } from '@/lib/supabase/types';

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

export async function listParceiros(): Promise<Parceiro[]> {
  if (IS_MOCK) {
    await delay();
    return [...mockParceiros].sort((a, b) => (a.ordem ?? 0) - (b.ordem ?? 0));
  }
  const { data, error } = await db
    .from('parceiros')
    .select('*')
    .eq('ativo', true)
    .order('ordem', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Parceiro[];
}

/** Mensagem de empresas que querem ser parceiras. */
export async function enviarPropostaParceria(payload: {
  nome: string;
  email: string;
  empresa?: string;
  mensagem: string;
}): Promise<void> {
  if (IS_MOCK) {
    await delay(400);
    console.info('[mock] proposta de parceria:', payload);
    return;
  }
  const { error } = await db.from('mensagens_contato').insert([
    {
      nome: payload.nome,
      email: payload.email,
      assunto: `Proposta de parceria - ${payload.empresa ?? ''}`,
      mensagem: payload.mensagem,
    },
  ]);
  if (error) throw new Error(error.message);
}