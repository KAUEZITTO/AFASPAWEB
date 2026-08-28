import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { IconUsers, IconUser, IconArrowRight, IconHeart, IconShield } from '@/components/ui/icons';

// Atalhos rápidos (estilo CRF-PA: "Farmacêutico / Pessoa Jurídica / Cidadão")
const LINKS = [
  {
    icon: IconUser,
    title: 'Sou Farmacêutico',
    text: 'Representação, defesa e valorização da sua profissão no Pará.',
    to: '/servicos',
  },
  {
    icon: IconHeart,
    title: 'Quero me Associar',
    text: 'Faça parte e tenha benefícios exclusivos e apoio profissional.',
    to: '/associe-se',
  },
  {
    icon: IconShield,
    title: 'Parcerias e Benefícios',
    text: 'Convênios com óticas, laboratórios e serviços jurídicos.',
    to: '/parcerias',
  },
  {
    icon: IconUsers,
    title: 'Cursos e Eventos',
    text: 'Capacitação contínua e eventos para a categoria.',
    to: '/cursos',
  },
];

/** Bloco de atalhos rápidos em cards na home. */
export function QuickLinks() {
  return (
    <section className="container-site -mt-10 pb-4 sm:-mt-14" aria-label="Atalhos rápidos">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {LINKS.map((l) => (
          <Link key={l.title} to={l.to}>
            <Card className="h-full">
              <div className="p-5 sm:p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-magenta-50 text-magenta-600">
                  <l.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg uppercase text-navy-900">{l.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">{l.text}</p>
                <span className="arrow-link mt-4">
                  Saiba mais <IconArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}