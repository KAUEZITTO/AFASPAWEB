import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { IconArrowRight } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

// Slides do hero rotativo (campanhas/eventos em destaque)
const SLIDES = [
  {
    tag: 'Congresso Farmacêutico',
    title: 'Saúde Estética Segura',
    text: 'Participe do evento de referência dos farmacêuticos do Pará. Inscrições abertas com desconto para associados.',
    cta: 'Inscreva-se agora',
    to: '/cursos',
  },
  {
    tag: 'Associe-se à AFASPA',
    title: 'Proteja e Valorize sua Carreira',
    text: 'Benefícios exclusivos, assessoria jurídica, cursos e uma rede forte de apoio profissional e social.',
    cta: 'Quero me associar',
    to: '/associe-se',
  },
  {
    tag: 'Novidades',
    title: 'Novos Benefícios para Associados',
    text: 'Parcerias renovadas com óticas, laboratórios e serviços jurídicos exclusivos para a categoria.',
    cta: 'Conhecer parcerias',
    to: '/parcerias',
  },
];

/**
 * Hero de entrada com banner rotativo em destaque.
 * Responsivo e acessível (controles de próximo/anterior).
 */
export function Hero() {
  const [active, setActive] = useState(0);

  // Avança automaticamente a cada 6s
  useEffect(() => {
    const t = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = SLIDES[active];

  return (
    <section
      className="relative overflow-hidden bg-hero-pattern text-white"
      aria-label="Destaques"
    >
      <div className="container-site flex min-h-[70vh] flex-col justify-center py-16 lg:min-h-[80vh]">
        <div key={active} className="animate-fade-up max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-magenta-600 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
            {slide.tag}
          </span>
          <h1 className="mt-5 font-display text-4xl uppercase leading-tight sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-100">
            {slide.text}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to={slide.to}>
              <Button size="lg" variant="primary">
                {slide.cta} <IconArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/institucional">
              <Button size="lg" variant="ghost">
                Conheça a AFASPA
              </Button>
            </Link>
          </div>
        </div>

        {/* Controles / indicadores do banner */}
        <div className="mt-12 flex items-center gap-3">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Ir para o slide ${i + 1}`}
              className={cn(
                'h-2.5 rounded-full transition-all',
                i === active ? 'w-10 bg-magenta-500' : 'w-2.5 bg-white/40 hover:bg-white/70'
              )}
            />
          ))}
        </div>
      </div>

      {/* Faixa orgânica de separação */}
      <svg viewBox="0 0 1440 60" className="block w-full" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#ffffff" d="M0,32 C240,72 480,0 720,20 C960,40 1200,70 1440,28 L1440,60 L0,60 Z" />
      </svg>
    </section>
  );
}