import { useState } from 'react';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { IconX } from '@/components/ui/icons';
import { AdminTitle } from './adminUtils';
import type { Parceiro } from '@/lib/supabase/types';
import { listParceiros } from '@/lib/api/partners';

type FormParceiro = { nome: string; categoria: string; descricao: string; beneficios: string; site_url: string };
const vazio: FormParceiro = { nome: '', categoria: '', descricao: '', beneficios: '', site_url: '' };

/** CRUD de parceiros (admin). Em produção grava em `public.parceiros`. */
export function AdminParceirosPage() {
  const [parceiros, setParceiros] = useState<Parceiro[]>([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState<Parceiro | null>(null);
  const [form, setForm] = useState<FormParceiro>(vazio);

  function abrirForm(p?: Parceiro) {
    setEditando(p ?? null);
    setForm(
      p
        ? {
            nome: p.nome,
            categoria: p.categoria ?? '',
            descricao: p.descricao ?? '',
            beneficios: p.beneficios ?? '',
            site_url: p.site_url ?? '',
          }
        : vazio
    );
    setModalAberto(true);
  }

  function salvar(e: React.FormEvent) {
    e.preventDefault();
    const novo: Parceiro = {
      id: editando?.id ?? `p${Date.now()}`,
      nome: form.nome,
      categoria: form.categoria,
      descricao: form.descricao,
      beneficios: form.beneficios,
      site_url: form.site_url,
      ativo: true,
      exclusivo_associado: editando?.exclusivo_associado ?? false,
    };
    setParceiros((arr) => (editando ? arr.map((x) => (x.id === editando.id ? novo : x)) : [...arr, novo]));
    setModalAberto(false);
  }

  function deletar(id: string) {
    setParceiros((arr) => arr.filter((x) => x.id !== id));
  }

  return (
    <>
      <Seo title="Parceiros | Admin AFASPA" />
      <AdminTitle
        title="Parceiros"
        subtitle="Gerencie os parceiros e benefícios exibidos no site."
        action={<Button onClick={() => abrirForm()}>+ Novo parceiro</Button>}
      />

      <div className="mb-4">
        <Button variant="secondary" size="sm" onClick={() => listParceiros().then(setParceiros)}>
          Carregar parceiros do banco
        </Button>
      </div>

      <Card>
        <CardBody>
          {parceiros.length === 0 ? (
            <p className="py-8 text-center text-sm text-navy-300">
              Nenhum parceiro carregado. Clique em "Carregar parceiros do banco" ou adicione um novo.
            </p>
          ) : (
            <ul className="divide-y divide-navy-50">
              {parceiros.map((p) => (
                <li key={p.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-bold text-navy-800">{p.nome}</h3>
                    <p className="text-sm text-navy-300">{p.categoria} · {p.beneficios}</p>
                    {p.exclusivo_associado && (
                      <span className="badge mt-1 bg-magenta-50 text-magenta-700 border border-magenta-200">
                        Exclusivo para associados
                      </span>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => abrirForm(p)}
                      className="min-h-[44px] rounded-xl border border-navy-200 px-4 text-sm font-bold text-navy-700 hover:bg-navy-50"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => deletar(p.id)}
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

      <Modal
        open={modalAberto}
        onClose={() => setModalAberto(false)}
        title={editando ? 'Editar parceiro' : 'Novo parceiro'}
      >
        <form onSubmit={salvar} className="space-y-4" noValidate>
          <Input label="Nome" required value={form.nome} onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))} />
          <Input label="Categoria" placeholder="Ex.: Ótica, Laboratório, Jurídico" value={form.categoria} onChange={(e) => setForm((f) => ({ ...f, categoria: e.target.value }))} />
          <Textarea label="Descrição" value={form.descricao} onChange={(e) => setForm((f) => ({ ...f, descricao: e.target.value }))} />
          <Textarea label="Benefícios" placeholder="Ex.: Desconto de 20% para associados" value={form.beneficios} onChange={(e) => setForm((f) => ({ ...f, beneficios: e.target.value }))} />
          <Input label="Link (opcional)" placeholder="https://..." value={form.site_url} onChange={(e) => setForm((f) => ({ ...f, site_url: e.target.value }))} />
          <div className="flex gap-3 pt-2">
            <Button type="submit" variant="primary" className="flex-1">Salvar parceiro</Button>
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