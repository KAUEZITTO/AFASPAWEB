// ============================================================
//  Serviços de NOTÍCIAS
//  Em produção usa o Supabase; em modo demonstração retorna
//  os dados locais de mockData.ts.
// ============================================================
import { db, IS_MOCK } from '@/lib/supabase/client';
import { mockNoticias } from '@/lib/supabase/mockData';
import type { Noticia } from '@/lib/supabase/types';

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

/** Pega notícias publicadas, mais recentes primeiro. */
export async function listNoticiasPublicadas(): Promise<Noticia[]> {
  if (IS_MOCK) {
    await delay();
    return [...mockNoticias]
      .filter((n) => n.publicada)
      .sort((a, b) => (b.criado_em ?? '').localeCompare(a.criado_em ?? ''));
  }
  const { data, error } = await db
    .from('noticias')
    .select('*')
    .eq('publicada', true)
    .order('criado_em', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Noticia[];
}

/** Busca uma notícia por id. */
export async function getNoticia(id: string): Promise<Noticia | null> {
  if (IS_MOCK) {
    await delay(150);
    return mockNoticias.find((n) => n.id === id) ?? null;
  }
  const { data, error } = await db.from('noticias').select('*').eq('id', id).single();
  if (error) throw new Error(error.message);
  return (data ?? null) as Noticia | null;
}

/** Converte um título em slug amigável (ex: "Olá Mundo" -> "ola-mundo"). */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}