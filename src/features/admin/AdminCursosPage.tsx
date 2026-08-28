import { useState } from 'react';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { IconX, IconDownload } from '@/components/ui/icons';
import { AdminTitle, baixarCSV } from './adminUtils';
import type { Curso, InscricaoCurso, StatusCurso, Modalidade } from '@/lib/supabase/types';
import { listCursos } from '@/lib/api/courses';

type FormCurso = {
  titulo: string;
  descricao: string;
  professor: string;
  carga_horaria: string;
  data_inicio: string;
  horario: string;
  local: string;
  modalidade: Modalidade;
  vagas: string;
  valor: string;
  status: StatusCurso;
};

const formularioVazio: FormCurso = {
  titulo: '',
  descricao: '',
  professor: '',
  carga_horaria: '',
  data_inicio: '',
  horario: '',
  local: '',
  modalidade: 'presencial',
  vagas: '',
  valor: '',
  status: 'em_breve',
};

/** CRUD de cursos/eventos + listagem de inscritos com exportação CSV (admin). */
export function AdminCursosPage() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [inscritos] = useState<Record<string, InscricaoCurso[]>>({});
  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState<Curso | null>(null);
  const [form, setForm] = useState<FormCurso>(formularioVazio);

  function abrirForm(curso?: Curso) {
    setEditando(curso ?? null);
    setForm(
      curso
        ? {
            titulo: curso.titulo,
            descricao: curso.descricao ?? '',
            professor: curso.professor ?? '',
            carga_horaria: curso.carga_horaria ?? '',
            data_inicio: curso.data_inicio ?? '',
            horario: curso.horario ?? '',
            local: curso.local ?? '',
            modalidade: curso.modalidade ?? 'presencial',
            vagas: String(curso.vagas ?? ''),
            valor: String(curso.valor ?? ''),
            status: curso.status,
          }
        : formularioVazio
    );
    setModalAberto(true);
  }

  function salvar(e: React.FormEvent) {
    e.preventDefault();
    const novo: Curso = {
      id: editando?.id ?? `c${Date.now()}`,
      titulo: form.titulo,
      descricao: form.descricao,
      professor: form.professor,
      carga_horaria: form.carga_horaria,
      data_inicio: form.data_inicio || null,
      horario: form.horario,
      local: form.local,
      modalidade: form.modalidade,
      vagas: form.vagas ? Number(form.vagas) : null,
      valor: form.valor ? Number(form.valor) : 0,
      status: form.status,
    };
    setCursos((arr) => (editando ? arr.map((c) => (c.id === editando.id ? novo : c)) : [novo, ...arr]));
    setModalAberto(false);
  }

  function deletar(id: string) {
    setCursos((arr) => arr.filter((c) => c.id !== id));
  }

  // Simula a lista de inscritos (em produção: consulta de inscricoes_cursos)
  function dosInscritos(cursoId: string): InscricaoCurso[] {
    return inscritos[cursoId] ?? [];
  }

  function exportarCSV(cursoId: string, titulo: string) {
    const linhas = dosInscritos(cursoId).map((i) => [
      i.nome,
      i.cpf ?? '',
      i.email,
      i.telefone ?? '',
      i.numero_crf ?? '',
      i.is_associado ? 'Sim' : 'Não',
      i.status ?? 'pendente',
    ]);
    baixarCSV(
      ['Nome', 'CPF', 'E-mail', 'Telefone', 'CRF', 'Associado', 'Status'],
      linhas,
      `inscritos-${titulo.toLowerCase().replace(/\s+/g, '-')}`
    );
  }
return (
    <>
      <Seo title="Cursos | Admin AFASPA" />
      <AdminTitle
        title="Cursos e Inscritos"
        subtitle="Gerencie cursos/eventos e exporte a lista de inscritos."
        action={<Button onClick={() => abrirForm()}>+ Novo curso</Button>}
      />

      <div className="mb-4">
        <Button variant="secondary" size="sm" onClick={() => listCursos().then(setCursos)}>
          Carregar cursos do banco
        </Button>
      </div>

      <Card>
        <CardBody>
          {cursos.length === 0 ? (
            <p className="py-8 text-center text-sm text-navy-300">
              Nenhum curso carregado. Clique em "Carregar cursos do banco" ou cadastre um novo.
            </p>
          ) : (
            <ul className="divide-y divide-navy-50">
              {cursos.map((c) => (
                <li key={c.id} className="flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="font-bold text-navy-800">{c.titulo}</h3>
                    <p className="text-sm text-navy-300">
                      {c.data_inicio ?? 'Data a definir'} · {c.modalidade} · {c.status}
                    </p>
                    <p className="text-sm text-navy-400">
                      Inscritos cadastrados neste curso: {dosInscritos(c.id).length}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      onClick={() => exportarCSV(c.id, c.titulo)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-emerald-200 px-4 text-sm font-bold text-emerald-700 hover:bg-emerald-50"
                    >
                      <IconDownload className="h-4 w-4" /> Exportar CSV
                    </button>
                    <button
                      onClick={() => abrirForm(c)}
                      className="min-h-[44px] rounded-xl border border-navy-200 px-4 text-sm font-bold text-navy-700 hover:bg-navy-50"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => deletar(c.id)}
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

      {/* Modal de criação/edição de curso */}
      <Modal
        open={modalAberto}
        onClose={() => setModalAberto(false)}
        title={editando ? 'Editar curso' : 'Novo curso'}
        className="max-w-2xl"
      >
        <form onSubmit={salvar} className="grid gap-4 sm:grid-cols-2" noValidate>
          <div className="sm:col-span-2">
            <Input label="Título" required value={form.titulo} onChange={(e) => setForm((f) => ({ ...f, titulo: e.target.value }))} />
          </div>
          <div className="sm:col-span-2">
            <Textarea label="Descrição" className="min-h-[100px]" value={form.descricao} onChange={(e) => setForm((f) => ({ ...f, descricao: e.target.value }))} />
          </div>
          <Input label="Professor" value={form.professor} onChange={(e) => setForm((f) => ({ ...f, professor: e.target.value }))} />
          <Input label="Carga horária" placeholder="Ex.: 12h" value={form.carga_horaria} onChange={(e) => setForm((f) => ({ ...f, carga_horaria: e.target.value }))} />
          <Input label="Data de início" type="date" value={form.data_inicio} onChange={(e) => setForm((f) => ({ ...f, data_inicio: e.target.value }))} />
          <Input label="Horário" placeholder="Ex.: 08:00 - 12:00" value={form.horario} onChange={(e) => setForm((f) => ({ ...f, horario: e.target.value }))} />
          <Input label="Local" placeholder="Local ou 'Online'" value={form.local} onChange={(e) => setForm((f) => ({ ...f, local: e.target.value }))} />
          <Select label="Modalidade" value={form.modalidade} onChange={(e) => setForm((f) => ({ ...f, modalidade: e.target.value as Modalidade }))}>
            <option value="presencial">Presencial</option>
            <option value="online">Online</option>
            <option value="hibrido">Híbrido</option>
          </Select>
          <Input label="Vagas" type="number" min={0} value={form.vagas} onChange={(e) => setForm((f) => ({ ...f, vagas: e.target.value }))} />
          <Input label="Valor (R$)" type="number" min={0} step="0.01" value={form.valor} onChange={(e) => setForm((f) => ({ ...f, valor: e.target.value }))} />
          <Select label="Status" value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as StatusCurso }))}>
            <option value="em_breve">Em breve</option>
            <option value="aberto">Inscrições abertas</option>
            <option value="encerrado">Encerrado</option>
          </Select>
          <div className="flex gap-3 pt-2 sm:col-span-2">
            <Button type="submit" variant="primary" className="flex-1">
              Salvar curso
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