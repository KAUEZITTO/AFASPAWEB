import { Link } from 'react-router-dom';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { IconArrowRight } from '@/components/ui/icons';

/** Seção "O que é a AFASPA" - missão da entidade. */
export function AboutStrip() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <SectionHeader
            eyebrow="Quem somos"
            title="Uma associação que cuida de quem cuida"
          />
          <p className="leading-relaxed text-navy-300">
            A <strong className="text-navy-800">AFASPA — Associação Farmacêutica de
            Ação Social e Profissional do Pará</strong> é uma associação de classe que
            representa e defende os farmacêuticos no estado. Unimos formação,
            benefícios e apoio jurídico para valorizar o profissional e melhorar a
            qualidade de vida social de toda a categoria.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              'Valorização e defesa da profissão farmacêutica',
              'Capacitação contínua com cursos e eventos',
              'Benefícios e convênios exclusivos para associados',
              'Assessoria jurídica e orientação profissional',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-magenta-500" />
                <span className="text-navy-300">{item}</span>
              </li>
            ))}
          </ul>
          <Link to="/institucional" className="mt-8 inline-block">
            <Button variant="outline">
              Saiba mais sobre a AFASPA <IconArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Cartão resumo de números */}
        <div className="rounded-3xl bg-hero-pattern p-8 text-white sm:p-10">
          <h3 className="font-display text-2xl uppercase">Em números</h3>
          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            {[
              { v: '+30', l: 'anos de atuação' },
              { v: '+2 mil', l: 'associados' },
              { v: '+40', l: 'parceiros' },
            ].map((n) => (
              <div key={n.l}>
                <p className="font-display text-3xl text-magenta-300">{n.v}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-navy-100">{n.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}