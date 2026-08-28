import { Link } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';
import { IconPhone, IconMail, IconPin, IconWhats, IconInsta, IconFacebook } from '@/components/ui/icons';
import { CONTACT, SITE_FULL_NAME } from '@/config';

const linksIntitucional = [
  { to: '/institucional', label: 'Quem somos' },
  { to: '/institucional#missao', label: 'Missão, visão e valores' },
  { to: '/institucional#diretoria', label: 'Diretoria' },
  { to: '/institucional#estatuto', label: 'Estatuto' },
  { to: '/associe-se', label: 'Seja um associado' },
];

const linksNavegacao = [
  { to: '/noticias', label: 'Notícias' },
  { to: '/cursos', label: 'Cursos e Eventos' },
  { to: '/parcerias', label: 'Parcerias' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/login', label: 'Área do Associado' },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Faixa rosa de destaque */}
      <div className="h-1.5 bg-gradient-to-r from-magenta-600 via-magenta-400 to-magenta-600" />

      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Coluna: marca + resumo */}
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-100">
            {SITE_FULL_NAME}. Valorizando a profissão farmacêutica e a qualidade
            de vida social dos profissionais no estado do Pará.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram AFASPA"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-magenta-600"
            >
              <IconInsta />
            </a>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook AFASPA"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-magenta-600"
            >
              <IconFacebook />
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp AFASPA"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-magenta-600"
            >
              <IconWhats />
            </a>
          </div>
        </div>

        {/* Coluna: institucional */}
        <nav aria-label="Links institucionais">
          <h3 className="font-display text-sm uppercase tracking-widest text-magenta-300">Institucional</h3>
          <ul className="mt-4 space-y-2">
            {linksIntitucional.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-navy-100 transition-colors hover:text-magenta-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Coluna: navegação */}
        <nav aria-label="Links úteis">
          <h3 className="font-display text-sm uppercase tracking-widest text-magenta-300">Links úteis</h3>
          <ul className="mt-4 space-y-2">
            {linksNavegacao.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-navy-100 transition-colors hover:text-magenta-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Coluna: contato */}
        <div>
          <h3 className="font-display text-sm uppercase tracking-widest text-magenta-300">Contato</h3>
          <ul className="mt-4 space-y-3 text-sm text-navy-100">
            <li className="flex items-start gap-3">
              <IconPin className="mt-0.5 shrink-0 text-magenta-300" />
              <span>{CONTACT.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <IconPhone className="shrink-0 text-magenta-300" />
              <a href={`tel:91${CONTACT.phone.replace(/\D/g, '')}`} className="hover:text-magenta-300">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <IconMail className="shrink-0 text-magenta-300" />
              <a href={`mailto:${CONTACT.email}`} className="hover:text-magenta-300">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <IconWhats className="shrink-0 text-magenta-300" />
              <a href={`https://wa.me/${CONTACT.whatsapp}`} className="hover:text-magenta-300">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="container-site flex flex-col items-center justify-between gap-2 text-center text-xs text-navy-200 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_FULL_NAME}. Todos os direitos reservados.</p>
          <p>AFASPA - Valorizando quem cuida da saúde.</p>
        </div>
      </div>
    </footer>
  );
}