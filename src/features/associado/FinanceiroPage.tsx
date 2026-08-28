import { Link } from 'react-router-dom';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { IconDownload } from '@/components/ui/icons';
import { useAuth } from '@/features/auth/AuthContext';

/** Financeiro: status da mensalidade/anuidade e 2ª via de boleto. */
export function FinanceiroPage() {
  const { associado } = useAuth();

  return (
    <>
      <Seo title="Financeiro | AFASPA" />
      <h1 className="font-display text-2xl uppercase text-navy-900">Financeiro</h1>
      <p className="mt-2 text-navy-300">Acompanhe sua situação financeira com a associação.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Situação financeira */}
        <Card className="lg:col-span-2">
          <CardBody>
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-base uppercase text-navy-900">Situação da anuidade</h2>
              <span className="badge bg-emerald-50 text-emerald-700 border border-emerald-200">Em dia</span>
            </div>
            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-bold uppercase text-navy-400">Anuidade {new Date().getFullYear()}</dt>
                <dd className="mt-1 font-bold text-navy-800">R$ 180,00 — Paga</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-navy-400">Próximo vencimento</dt>
                <dd className="mt-1 font-bold text-navy-800">Jan/{new Date().getFullYear() + 1}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase text-navy-400">Nº associado</dt>
                <dd className="mt-1 font-bold text-navy-800">{associado?.matricula ?? '—'}</dd>
              </div>
            </dl>
            <p className="mt-4 rounded-xl bg-navy-50 p-4 text-sm text-navy-400">
              Em produção, esta área será integrada ao sistema de cobrança (ex.: boletos via
              gateway) para emissão de 2ª via automaticamente.
            </p>
          </CardBody>
        </Card>

        {/* Histórico */}
        <Card>
          <CardBody>
            <h2 className="font-display text-base uppercase text-navy-900">Histórico de pagamentos</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { ano: new Date().getFullYear(), v: 'R$ 180,00', s: 'Pago' },
                { ano: new Date().getFullYear() - 1, v: 'R$ 180,00', s: 'Pago' },
                { ano: new Date().getFullYear() - 2, v: 'R$ 160,00', s: 'Pago' },
              ].map((p) => (
                <li key={p.ano} className="flex items-center justify-between gap-3 border-b border-navy-50 pb-2">
                  <span className="font-bold text-navy-700">Anuidade {p.ano}</span>
                  <span className="text-navy-400">{p.v}</span>
                  <span className="font-bold text-emerald-600">{p.s}</span>
                </li>
              ))}
            </ul>
            <Button variant="secondary" size="sm" className="mt-5 w-full" disabled>
              <IconDownload className="h-4 w-4" /> 2ª via de boleto
            </Button>
            <p className="mt-2 text-center text-xs text-navy-400">
              Para 2ª via, chame a secretaria pelo WhatsApp.
            </p>
          </CardBody>
        </Card>
      </div>

      <div className="mt-6">
        <Link to="/painel" className="font-bold text-magenta-600 hover:underline">← Voltar ao painel</Link>
      </div>
    </>
  );
}