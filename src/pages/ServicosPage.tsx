import { PageHeader } from '@/components/lib/PageHeader';
import { Seo } from '@/components/lib/Seo';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Link } from 'react-router-dom';
import { IconShield, IconUser, IconWhats, IconCheck } from '@/components/ui/icons';

// Serviços oferecidos pela associação (baseado no conteúdo real do Instagram da AFASPA)
const SERVICOS = [
  {
    icon: IconShield,
    title: 'Assessoria Jurídica',
    text: 'Orientações nas áreas trabalhista, previdenciária e cível, além de defesa profissional. Exclusivo para associados.',
  },
  {
    icon: IconUser,
    title: 'Orientação Profissional',
    text: 'Suporte para registro, regularização de situação e esclarecimentos sobre a atuação farmacêutica.',
  },
  {
    icon: IconCheck,
    title: 'Cursos e Certificados',
    text: 'Capacitação contínua com emissão de certificados para valorização na carreira.',
  },
  {
    icon: IconWhats,
    title: 'Atendimento e Comunicação',
    text: 'Canais diretos com a secretaria, novidades e comunicados da categoria.',
  },
];

/** Página de serviços oferecidos pela associação. */
export function ServicosPage() {
  return (
    <>
      <Seo
        title="Serviços | AFASPA"
        description="Serviços oferecidos pela AFASPA aos farmacêuticos: assessoria jurídica, orientação profissional, cursos e benefícios."
      />
      <PageHeader
        eyebrow="Atuação"
        title="Serviços"
        subtitle="O que a AFASPA oferece para valorizar e apoiar o farmacêutico no Pará."
      />

      <Section>
        <SectionHeader
          eyebrow="Nossos serviços"
          title="Apoio completo à categoria"
          subtitle="Conheça os serviços que a associação disponibiliza a farmacêuticos e associados."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {SERVICOS.map((s) => (
            <Card key={s.title}>
              <CardBody>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-magenta-50 text-magenta-600">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-display text-lg uppercase text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">{s.text}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <div className="grid items-center gap-8 rounded-3xl bg-white p-8 shadow-soft lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Área jurídica" title="Serviços jurídicos ofertados pela AFASP-PA" />
            <p className="text-navy-300">
              Associados têm acesso a orientação jurídica em questões como vínculo de
              trabalho, piso salarial, defesa profissional e consultas previdenciárias.
              A solicitação é feita pela área do associado, com acompanhamento do andamento.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/login">
              <Button size="lg" variant="primary" className="w-full">Acessar área do associado</Button>
            </Link>
            <Link to="/associe-se">
              <Button size="lg" variant="outline" className="w-full">Quero me associar</Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}