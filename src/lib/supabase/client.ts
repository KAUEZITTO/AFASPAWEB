// ============================================================
//  Cliente do Supabase.
//  Se VITE_USE_MOCK=true (ou sem credenciais), o app roda em
//  "modo demonstração": as funções de dados (em src/lib/api/*)
//  retornam dados locais em vez de consultar o banco.
// ============================================================
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** true quando estamos em modo demonstração (sem backend). */
export const IS_MOCK: boolean =
  import.meta.env.VITE_USE_MOCK === 'true' || !url || !anonKey;

/**
 * O cliente Supabase real. Só use quando IS_MOCK = false.
 * Os módulos de serviço em /src/lib/api já tratam o modo demo.
 */
export const db: SupabaseClient =
  IS_MOCK ? ({} as SupabaseClient) : createClient(url!, anonKey!);

export default db;