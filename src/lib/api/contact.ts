// ============================================================
//  Serviço de MENSAGENS DE CONTATO
// ============================================================
import { db, IS_MOCK } from '@/lib/supabase/client';
import type { MensagemContato } from '@/lib/supabase/types';

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

export async function enviarMensagemContato(m: MensagemContato): Promise<void> {
  if (IS_MOCK) {
    await delay(400);
    console.info('[mock] mensagem de contato:', m);
    return;
  }
  const { error } = await db.from('mensagens_contato').insert([m]);
  if (error) throw new Error(error.message);
}