// ============================================================
//  Serviços de CURSOS/EVENTOS e INSCRIÇÕES
// ============================================================
import { db, IS_MOCK } from '@/lib/supabase/client';
import { mockCursos } from '@/lib/supabase/mockData';
import type { Curso, InscricaoCurso } from '@/lib/supabase/types';

const delay = (ms = 250) => new Promise((r) => setTimeout(r, ms));

export async function listCursos(): Promise<Curso[]> {
  if (IS_MOCK) {
    await delay();
    return [...mockCursos].sort((a, b) =>
      (b.data_inicio ?? '').localeCompare(a.data_inicio ?? '')
    );
  }
  const { data, error } = await db
    .from('cursos')
    .select('*')
    .order('data_inicio', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []) as Curso[];
}

export async function getCurso(id: string): Promise<Curso | null> {
  if (IS_MOCK) {
    await delay(150);
    return mockCursos.find((c) => c.id === id) ?? null;
  }
  const { data, error } = await db.from('cursos').select('*').eq('id', id).single();
  if (error) throw new Error(error.message);
  return (data ?? null) as Curso | null;
}

/** Grava a inscrição de um curso/evento na base. */
export async function inscreverNoCurso(inscricao: InscricaoCurso): Promise<void> {
  if (IS_MOCK) {
    await delay(400);
    console.info('[mock] inscrição registrada:', inscricao);
    return;
  }
  const { error } = await db.from('inscricoes_cursos').insert([inscricao]);
  if (error) throw new Error(error.message);
}

export async function minhasInscricoes(userId: string): Promise<InscricaoCurso[]> {
  if (IS_MOCK) {
    await delay(200);
    return [];
  }
  const { data, error } = await db
    .from('inscricoes_cursos')
    .select('*')
    .eq('user_id', userId);
  if (error) throw new Error(error.message);
  return (data ?? []) as InscricaoCurso[];
}