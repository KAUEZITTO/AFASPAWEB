import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Spinner } from '@/components/ui/Spinner';
import { listParceiros } from '@/lib/api/partners';
import type { Parceiro } from '@/lib/supabase/types';

/**
 * Faixa de logos de parceiros.
 * Em desktop vira um carrossel (marquee) contínuo; em mobile, grid simples.
 */
export function PartnersStrip() {
  const [parceiros, setParceiros] = useState<Parceiro[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listParceiros()
      .then(setParceiros)
      .finally(() => setLoading(false));
  }, []);

  const exibiveis = parceiros.slice(0, 8);
  // duplica a lista para o movimento do marquee ser contínuo
  const itens = [...exibiveis, ...exibiveis];

  return (
    <Section>
      <SectionHeader
        align="center"
        eyebrow="Quem nos apoia"
        title="Parceiros da AFASPA"
        subtitle="Convênios e benefícios que fazem a diferença para os associados."
      />

      {loading ? (
        <Spinner />
      ) : (
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-8">
            {itens.map((p, i) => (
              <div
                key={`${p.id}-${i}`}
                className="flex shrink-0 items-center justify-center rounded-2xl border border-navy-100 bg-white px-8 py-5 shadow-soft"
              >
                {p.logo_url ? (
                  <img src={p.logo_url} alt={p.nome} className="h-10 w-auto" loading="lazy" />
                ) : (
                  <span className="whitespace-nowrap font-display text-lg uppercase text-navy-700">
                    {p.nome}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10 text-center">
        <Link to="/parcerias" className="font-bold text-magenta-600 hover:text-magenta-700">
          Ver todos os benefícios →
        </Link>
      </div>
    </Section>
  );
}