import { useEffect, useState } from 'react';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { Spinner } from '@/components/ui/Spinner';
import { listParceiros } from '@/lib/api/partners';
import type { Parceiro } from '@/lib/supabase/types';
import { useAuth } from '@/features/auth/AuthContext';

/** Benefícios e parcerias exclusivas para associados. */
export function BeneficiosPage() {
  const { associado } = useAuth();
  const [parceiros, setParceiros] = useState<Parceiro[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listParceiros()
      .then(setParceiros)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Seo title="Benefícios | AFASPA" />
      <h1 className="font-display text-2xl uppercase text-navy-900">Benefícios e parcerias</h1>
      <p className="mt-2 text-navy-300">
        {associado?.nome?.split(' ')[0] ?? 'Associado'}, estes são os benefícios exclusivos
        liberados pela sua carteirinha.
      </p>

      {loading ? (
        <Spinner />
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {parceiros
            .filter((p) => p.exclusivo_associado || true)
            .map((p) => (
              <Card key={p.id}>
                <CardBody>
                  <div className="flex items-center gap-4">
                    {p.logo_url ? (
                      <img src={p.logo_url} alt={p.nome} className="h-12 w-12 rounded-xl object-contain" loading="lazy" />
                    ) : (
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-magenta-50 font-display text-lg uppercase text-magenta-600">
                        {p.nome.charAt(0)}
                      </span>
                    )}
                    <div>
                      <h2 className="font-display text-base uppercase text-navy-900">{p.nome}</h2>
                      <p className="text-xs font-bold uppercase text-magenta-600">{p.categoria}</p>
                    </div>
                  </div>
                  <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
                    {p.beneficios}
                  </p>
                  {p.site_url && (
                    <a
                      href={p.site_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block font-bold text-magenta-600 hover:underline"
                    >
                      Acessar benefício →
                    </a>
                  )}
                </CardBody>
              </Card>
            ))}
        </div>
      )}

      <div className="mt-8 rounded-2xl bg-navy-50 p-6">
        <p className="text-sm text-navy-400">
          <strong className="text-navy-700">Como usar?</strong> Apresente sua carteirinha digital
          (com QR code) nos estabelecimentos parceiros e informe que é associado AFASPA.
        </p>
      </div>
    </>
  );
}