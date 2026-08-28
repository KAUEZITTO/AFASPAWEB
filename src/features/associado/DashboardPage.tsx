import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { Seo } from '@/components/lib/Seo';
import { Card, CardBody } from '@/components/ui/Card';
import { IconCalendar, IconDoc, IconCard, IconShield } from '@/components/ui/icons';
import { formatarData } from '@/features/home/LatestNews';

const ACOES = [
  { icon: IconCard, title: 'Carteirinha digital', text: 'Acesse sua carteirinha com código QR.', to: '/painel/carteirinha' },
  { icon: IconCalendar, title: 'Meus cursos', text: 'Histórico de inscrições e certificados.', to: '/painel/meus-cursos' },
  { icon: IconDoc, title: 'Documentos', text: 'Solicite documentos e comunicados.', to: '/painel/documentos' },
  { icon: IconShield, title: 'Área jurídica', text: 'Solicite orientação jurídica.', to: '/painel/juridico' },
];

/** Visão geral do painel do associado. */
export function DashboardPage() {
  const { associado, session } = useAuth();

  return (
    <>
      <Seo title="Meu Painel | AFASPA" />
      <h1 className="font-display text-2xl uppercase text-navy-900 sm:text-3xl">
        Olá, {associado?.nome?.split(' ')[0] ?? 'Associado'} 👋
      </h1>
      <p className="mt-2 text-navy-300">
        Bem-vindo(a) à sua área do associado. Aqui você gerencia seus dados, cursos e benefícios.
      </p>

      {/* Status */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ACOES.map((a) => (
          <Link key={a.title} to={a.to}>
            <Card className="h-full">
              <CardBody>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-magenta-50 text-magenta-600">
                  <a.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-display text-base uppercase text-navy-900">{a.title}</h2>
                <p className="mt-1 text-sm text-navy-300">{a.text}</p>
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>

      {/* Resumo cadastral */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardBody>
            <h2 className="font-display text-lg uppercase text-navy-900">Meu cadastro</h2>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-bold text-navy-400">Nome</dt>
                <dd className="text-navy-800">{associado?.nome ?? '—'}</dd>
              </div>
              <div>
                <dt className="font-bold text-navy-400">E-mail</dt>
                <dd className="text-navy-800">{associado?.email_login ?? session?.user.email ?? '—'}</dd>
              </div>
              <div>
                <dt className="font-bold text-navy-400">CRF</dt>
                <dd className="text-navy-800">{associado?.numero_crf ?? '—'}</dd>
              </div>
              <div>
                <dt className="font-bold text-navy-400">Nº associado</dt>
                <dd className="text-navy-800">{associado?.matricula ?? '—'}</dd>
              </div>
            </dl>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <h2 className="font-display text-lg uppercase text-navy-900">Comunicados recentes</h2>
            <ul className="mt-4 space-y-3 text-sm text-navy-300">
              <li className="flex items-center justify-between gap-3 border-b border-navy-50 pb-2">
                <span>Congresso Farmacêutico — inscrições abertas</span>
                <span className="shrink-0 text-xs font-bold text-magenta-600">{formatarData(new Date().toISOString())}</span>
              </li>
              <li className="flex items-center justify-between gap-3 border-b border-navy-50 pb-2">
                <span>Renovação de benefícios de parcerias</span>
                <span className="shrink-0 text-xs font-bold text-navy-300">Jul/2026</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Assembleia geral ordinária</span>
                <span className="shrink-0 text-xs font-bold text-navy-300">Jun/2026</span>
              </li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </>
  );
}