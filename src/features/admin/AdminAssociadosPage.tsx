import { useState } from 'react';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { AdminTitle } from './adminUtils';
import type { Associado } from '@/lib/supabase/types';

// Dados de exemplo no modo demo (substitua pela consulta real ao Supabase)
const DEMO_PENDENTES: Associado[] = [
  {
    id: 'a1',
    nome: 'Farmacêutica Ana Paula',
    cpf: '111.222.333-44',
    email: 'ana.paula@email.com',
    telefone: '(91) 98888-1111',
    numero_crf: 'CRF-PA 1234',
    status: 'pendente',
    criado_em: '2026-08-25T10:00:00.000Z',
  },
  {
    id: 'a2',
    nome: 'Farmacêutico Bruno Dias',
    cpf: '555.666.777-88',
    email: 'bruno.dias@email.com',
    telefone: '(91) 97777-2222',
    numero_crf: 'CRF-PA 5678',
    status: 'pendente',
    criado_em: '2026-08-24T14:00:00.000Z',
  },
];

const ATIVOS: Associado[] = [
  {
    id: 'a3',
    nome: 'Farmacêutica Carla Melo',
    cpf: '111.000.111-00',
    email: 'carla.melo@email.com',
    numero_crf: 'CRF-PA 0001',
    status: 'ativo',
    matricula: 'ASS-1001',
  },
];

/** Aprovação de novos cadastros de associados (admin). */
export function AdminAssociadosPage() {
  const [pendentes, setPendentes] = useState<Associado[]>(DEMO_PENDENTES);
  const [aprovados, setAprovados] = useState<Associado[]>(ATIVOS);

  function aprovar(a: Associado) {
    // Em produção: update de status para 'ativo' + geração de matrícula
    setPendentes((p) => p.filter((x) => x.id !== a.id));
    setAprovados((s) => [...s, { ...a, status: 'ativo', matricula: `ASS-${1000 + Math.floor(Math.random() * 900)}` }]);
  }

  return (
    <>
      <Seo title="Associados | Admin AFASPA" />
      <AdminTitle
        title="Associados"
        subtitle="Aprove registros pendentes e consulte a base de associados."
      />

      {/* Pendentes */}
      <Card>
        <CardBody>
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg uppercase text-navy-900">Aguardando aprovação</h2>
            <Badge tone="amber">{pendentes.length} pendente(s)</Badge>
          </div>
          {pendentes.length === 0 ? (
            <p className="mt-4 text-sm text-navy-300">Nenhum cadastro pendente. 🎉</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {pendentes.map((a) => (
                <li key={a.id} className="flex flex-col gap-3 rounded-xl border border-navy-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-bold text-navy-800">{a.nome}</p>
                    <p className="text-sm text-navy-400">
                      {a.email} · {a.numero_crf} · {a.telefone}
                    </p>
                    <p className="text-xs text-navy-400">
                      Cadastrado em {a.criado_em ? new Date(a.criado_em).toLocaleDateString('pt-BR') : '—'}
                    </p>
                  </div>
                  <button
                    onClick={() => aprovar(a)}
                    className="min-h-[44px] shrink-0 rounded-xl bg-emerald-600 px-5 text-sm font-bold uppercase text-white hover:bg-emerald-700"
                  >
                    Aprovar cadastro
                  </button>
                </li>
              ))}
            </ul>
          )}
        </CardBody>
      </Card>

      {/* Ativos */}
      <Card className="mt-6">
        <CardBody>
          <h2 className="font-display text-lg uppercase text-navy-900">Associados ativos</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-navy-100 text-xs uppercase text-navy-400">
                  <th className="py-2 pr-4">Nome</th>
                  <th className="py-2 pr-4">Matrícula</th>
                  <th className="py-2 pr-4">CRF</th>
                  <th className="py-2 pr-4">E-mail</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {aprovados.map((a) => (
                  <tr key={a.id} className="border-b border-navy-50">
                    <td className="py-3 pr-4 font-bold text-navy-800">{a.nome}</td>
                    <td className="py-3 pr-4 text-navy-300">{a.matricula}</td>
                    <td className="py-3 pr-4 text-navy-300">{a.numero_crf}</td>
                    <td className="py-3 pr-4 text-navy-300">{a.email}</td>
                    <td className="py-3"><Badge tone="green">Ativo</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </>
  );
}