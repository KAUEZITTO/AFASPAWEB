import { useState } from 'react';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { IconX } from '@/components/ui/icons';
import { AdminTitle } from './adminUtils';
import { listNoticiasPublicadas, slugify } from '@/lib/api/news';
import type { Noticia } from '@/lib/supabase/types';
import { useAuth } from '@/features/auth/AuthContext';

/** CRUD de notícias (admin). Em produção grava em `public.noticias` no Supabase. */
export function AdminNoticiasPage() {
  const { session } = useAuth();
  const [noticias, setNoticias] = useState<Noticia[]>([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState<Noticia | null>(null);
  const [form, setForm] = useState({ titulo: '', resumo: '', conteudo: '' });

  function abrirForm(noticia?: Noticia) {
    setEditando(noticia ?? null);
    setForm({
      titulo: noticia?.titulo ?? '',
      resumo: noticia?.resumo ?? '',
      conteudo: noticia?.conteudo ?? '',
    });
    setModalAberto(true);
  }

  function salvar(e: React.FormEvent) {
    e.preventDefault();
    const nova: Noticia = {
      id: editando?.id ?? `n${Date.now()}`,
      titulo: form.titulo,
      slug: slugify(form.titulo),
      resumo: form.resumo,
      conteudo: form.conteudo,
      publicada: true,
      criado_em: editando?.criado_em ?? new Date().toISOString(),
    };
    setNoticias((arr) =>
      editando ? arr.map((n) => (n.id === editando.id ? nova : n)) : [nova, ...arr]
    );
    setModalAberto(false);
  }

  function deletar(id: string) {
    setNoticias((arr) => arr.filter((n) => n.id !== id));
  }

  return (
    <>
      <Seo title="Gerenciar notícias | Admin AFASPA" />
      <AdminTitle
        title="Notícias"
        subtitle="Cadastre, edite e publique notícias e comunicados."
        action={
          <Button onClick={() => abrirForm()}>
            + Nova notícia
          </Button>
        }
      />

      <div className="mb-4 flex items-center justify-end gap-3">
        <Button variant="secondary" size="sm" onClick={() => listNoticiasPublicadas().then(setNoticias)}>
          Carregar notícias do banco
        </Button>
        {session?.user.email && (
          <p className="text-xs text-navy-400">Logado como admin: {session.user.email}</p>
        )}
      </div>

      <Card>
        <CardBody>
          {noticias.length === 0 ? (
            <p className="py-8 text-center text-sm text-navy-300">
              Nenhuma notícia carregada. Clique em "Carregar notícias do banco" ou crie uma nova.
            </p>
          ) : (
            <ul className="divide-y divide-navy-50">
              {noticias.map((n) => (
                <li key={n.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-bold text-navy-800">{n.titulo}</h3>
                    <p className="text-sm text-navy-300 line-clamp-1">{n.resumo}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => abrirForm(n)}
                      className="min-h-[44px] rounded-xl border border-navy-200 px-4 text-sm font-bold text-navy-700 hover:bg-navy-50"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => deletar(n.id)}
                      className="min-h-[44px] rounded-xl border border-red-200 px-4 text-sm font-bold text-red-600 hover:bg-red-50"
                    >
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardBody>
      </Card>

      {/* Modal de criação/edição */}
      <Modal open={modalAberto} onClose={() => setModalAberto(false)} title={editando ? 'Editar notícia' : 'Nova notícia'}>
        <form onSubmit={salvar} className="space-y-4" noValidate>
          <Input
            label="Título"
            required
            value={form.titulo}
            onChange={(e) => setForm((f) => ({ ...f, titulo: e.target.value }))}
          />
          <Input
            label="Resumo"
            required
            value={form.resumo}
            onChange={(e) => setForm((f) => ({ ...f, resumo: e.target.value }))}
          />
          <Textarea
            label="Conteúdo"
            required
            className="min-h-[180px]"
            value={form.conteudo}
            onChange={(e) => setForm((f) => ({ ...f, conteudo: e.target.value }))}
          />
          <div className="flex gap-3 pt-2">
            <Button type="submit" variant="primary" className="flex-1">
              Salvar notícia
            </Button>
            <button
              type="button"
              onClick={() => setModalAberto(false)}
              className="flex min-h-[44px] items-center gap-1 rounded-xl px-4 text-sm font-bold text-navy-400 hover:bg-navy-50"
            >
              <IconX className="h-4 w-4" /> Cancelar
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}