import { useState } from 'react';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AdminTitle } from './adminUtils';
import type { MensagemContato } from '@/lib/supabase/types';

// Mensagens de exemplo (em produção: consulta de mensagens_contato, apenas admin)
const DEMO: MensagemContato[] = [
  {
    id: 'm1',
    nome: 'Farmacêutica Exemplo',
    email: 'exemplo@email.com',
    assunto: 'Dúvida sobre associação',
    mensagem: 'Gostaria de saber como me associar à AFASPA e quais os benefícios.',
    lida: false,
    criado_em: '2026-08-20T08:00:00.000Z',
  },
];

/** Visualização das mensagens recebidas pelo formulário de contato (admin). */
export function AdminMensagensPage() {
  const [mensagens] = useState<MensagemContato[]>(DEMO);
  const [lida, setLida] = useState<Record<string, boolean>>({});

  function marcarLida(id: string) {
    setLida((m) => ({ ...m, [id]: true }));
  }

  return (
    <>
      <Seo title="Mensagens | Admin AFASPA" />
      <AdminTitle
        title="Mensagens de contato"
        subtitle="Mensagens recebidas pelo site e propostas de parceria."
        action={<Button variant="secondary" size="sm" disabled>Carregar do banco (em breve)</Button>}
      />

      {mensagens.length === 0 ? (
        <p className="py-10 text-center text-navy-300">Nenhuma mensagem recebida.</p>
      ) : (
        <div className="grid gap-4">
          {mensagens.map((m) => {
            const jaLida = lida[m.id ?? ''];
            return (
              <Card key={m.id}>
                <CardBody>
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-navy-800">{m.nome}</h3>
                        {!jaLida && <Badge tone="magenta">Nova</Badge>}
                      </div>
                      <p className="text-sm text-navy-400">
                        {m.email} · {m.assunto} ·{' '}
                        {m.criado_em ? new Date(m.criado_em).toLocaleDateString('pt-BR') : ''}
                      </p>
                    </div>
                    {!jaLida && (
                      <button
                        onClick={() => m.id && marcarLida(m.id)}
                        className="min-h-[44px] shrink-0 rounded-xl border border-navy-200 px-4 text-sm font-bold text-navy-700 hover:bg-navy-50"
                      >
                        Marcar como lida
                      </button>
                    )}
                  </div>
                  <p className="mt-3 rounded-xl bg-navy-50 p-4 text-sm leading-relaxed text-navy-300">
                    {m.mensagem}
                  </p>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}