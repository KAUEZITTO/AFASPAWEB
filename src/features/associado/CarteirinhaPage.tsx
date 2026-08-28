import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { useAuth } from '@/features/auth/AuthContext';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { IconDownload } from '@/components/ui/icons';

/** Carteirinha digital do associado, com QR code opcional. */
export function CarteirinhaPage() {
  const { associado } = useAuth();
  const [qrData, setQrData] = useState<string>('');

  // Código único dentro do QR (matrícula/nome) - usado para validação presencial
  const qrConteudo = useMemo(
    () => JSON.stringify({ matricula: associado?.matricula, nome: associado?.nome }),
    [associado]
  );

  useEffect(() => {
    QRCode.toDataURL(qrConteudo, { width: 220, margin: 1 })
      .then(setQrData)
      .catch(() => setQrData(''));
  }, [qrConteudo]);

  const nome = associado?.nome ?? 'Associado';
  const iniciais = nome.split(' ').map((p) => p[0]).slice(0, 2).join('');

  return (
    <>
      <Seo title="Carteirinha digital | AFASPA" />
      <h1 className="font-display text-2xl uppercase text-navy-900">Carteirinha digital</h1>
      <p className="mt-2 text-navy-300">
        Apresente esta carteirinha para ter acesso aos benefícios da associação.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Carteirinha */}
        <Card className="overflow-hidden lg:col-span-2">
          <div className="bg-hero-pattern p-8 text-white">
            <p className="text-sm font-bold uppercase tracking-widest text-magenta-300">Associado AFASPA</p>
            <div className="mt-6 flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white font-display text-2xl uppercase text-navy-900">
                {iniciais}
              </div>
              <div>
                <p className="font-display text-xl uppercase">{nome}</p>
                <p className="mt-1 text-sm text-navy-100">Nº {associado?.matricula ?? '—'}</p>
              </div>
            </div>
            <div className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <p className="text-navy-200">CRF</p>
                <p className="font-bold">{associado?.numero_crf ?? '—'}</p>
              </div>
              <div>
                <p className="text-navy-200">Situação</p>
                <p className="font-bold text-emerald-300">Ativo</p>
              </div>
            </div>
          </div>
          <CardBody className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm text-navy-400">
              © {new Date().getFullYear()} AFASPA — Associação Farmacêutica de Ação Social e Profissional do Pará
            </p>
            <Button variant="secondary" size="sm" disabled>
              <IconDownload className="h-4 w-4" /> Baixar PDF
            </Button>
          </CardBody>
        </Card>

        {/* QR code */}
        <Card>
          <CardBody className="flex flex-col items-center text-center">
            <h2 className="font-display text-base uppercase text-navy-900">QR code de validação</h2>
            <div className="mt-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-soft">
              {qrData ? (
                <img src={qrData} alt={`QR code da carteirinha de ${nome}`} className="h-44 w-44" />
              ) : (
                <div className="flex h-44 w-44 items-center justify-center text-sm text-navy-300">Gerando...</div>
              )}
            </div>
            <p className="mt-3 text-sm text-navy-400">
              Escaneie para validar a carteirinha em eventos e parcerias.
            </p>
          </CardBody>
        </Card>
      </div>
    </>
  );
}