import { PageHeader } from '@/components/lib/PageHeader';
import { Seo } from '@/components/lib/Seo';
import { Section, SectionHeader } from '@/components/ui/Section';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { IconDownload, IconShield, IconUsers, IconHeart } from '@/components/ui/icons';

// Diretoria (fotos placeholder - substitua pelos retratos reais)
const DIRETORIA = [
  { nome: 'Dr.ª Maria Silva', cargo: 'Presidente' },
  { nome: 'Dr. João Santos', cargo: 'Vice-presidente' },
  { nome: 'Dra. Carla Oliveira', cargo: 'Secretária' },
  { nome: 'Dr. Paulo Souza', cargo: 'Tesoureiro' },
  { nome: 'Dra. Fernanda Costa', cargo: 'Diretora de Eventos' },
  { nome: 'Dr. Rafael Lima', cargo: 'Diretor de Comunicação' },
];

const VALORES = [
  { icon: IconShield, t: 'Defesa da profissão', d: 'Luta pela valorização e pelos direitos do farmacêutico.' },
  { icon: IconUsers, t: 'União da categoria', d: 'Fortalecimento do vínculo entre os profissionais.' },
  { icon: IconHeart, t: 'Ação social', d: 'Qualidade de vida e apoio social aos farmacêuticos.' },
];

/** Página Institucional: quem somos, missão/visão/valores, diretoria, estatuto. */
export function InstitucionalPage() {
  return (
    <>
      <Seo
        title="Institucional | AFASPA"
        description="Conheça a história, missão, visão, valores, diretoria e estatuto da Associação Farmacêutica do Pará."
      />
      <PageHeader
        eyebrow="Sobre nós"
        title="Institucional"
        subtitle="História, missão, diretoria e documentos da AFASPA."
      />

      {/* Quem somos / história */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Nossa história" title="Quem somos" />
            <p className="leading-relaxed text-navy-300">
              A <strong className="text-navy-800">AFASPA — Associação Farmacêutica de
              Ação Social e Profissional do Pará</strong> nasceu da união de farmacêuticos
              que acreditam no fortalecimento da categoria. Ao longo dos anos, a associação
              se consolidou como uma referência na representação profissional, na oferta de
              capacitação de qualidade e no apoio social aos seus associados em todo o estado.
            </p>
            <p className="mt-4 leading-relaxed text-navy-300">
              Atuamos em parceria com entidades, instituições de ensino e empresas para levar
              benefícios reais: cursos, eventos, convênios, assessoria jurídica e uma rede
              forte de apoio profissional e social.
            </p>
          </div>
          <div className="rounded-3xl bg-hero-pattern p-8 text-white sm:p-10">
            <h3 className="font-display text-2xl uppercase">Nossa missão</h3>
            <p className="mt-3 leading-relaxed text-navy-100">
              Promover a valorização profissional e a qualidade de vida social dos
              farmacêuticos do Pará, por meio de representação, capacitação e benefícios.
            </p>
            <h3 className="mt-6 font-display text-2xl uppercase">Nossa visão</h3>
            <p className="mt-3 leading-relaxed text-navy-100">
              Ser a principal referência de apoio e desenvolvimento da profissão
              farmacêutica no norte do Brasil.
            </p>
          </div>
        </div>
      </Section>

      {/* Valores */}
      <Section tone="light" id="missao">
        <SectionHeader
          align="center"
          eyebrow="O que nos guia"
          title="Nossos valores"
          subtitle="Princípios que orientam cada ação da associação para a categoria."
        />
        <div className="grid gap-6 sm:grid-cols-3">
          {VALORES.map((v) => (
            <Card key={v.t}>
              <CardBody className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-magenta-50 text-magenta-600">
                  <v.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-display text-lg uppercase text-navy-900">{v.t}</h3>
                <p className="mt-2 text-sm text-navy-300">{v.d}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </Section>

      {/* Diretoria */}
      <Section id="diretoria">
        <SectionHeader
          eyebrow="Quem conduz"
          title="Diretoria da AFASPA"
          subtitle="Equipe dedicada à representação e ao desenvolvimento da categoria."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIRETORIA.map((m) => (
            <Card key={m.nome}>
              <div className="flex flex-col items-center p-6 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-hero-pattern font-display text-2xl uppercase text-white">
                  {m.nome.split(' ').map((p) => p[0]).slice(0, 2).join('')}
                </div>
                <h3 className="mt-4 font-display text-base uppercase text-navy-900">{m.nome}</h3>
                <p className="mt-1 text-sm font-bold text-magenta-600">{m.cargo}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Estatuto */}
      <Section tone="light" id="estatuto">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-white p-8 shadow-soft sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl uppercase text-navy-900">Estatuto Social</h2>
            <p className="mt-2 text-navy-300">
              Baixe o estatuto da AFASPA em formato PDF para consulta.
            </p>
          </div>
          <Button variant="secondary">
            <IconDownload className="h-5 w-5" /> Baixar estatuto (PDF)
          </Button>
        </div>
      </Section>
    </>
  );
}