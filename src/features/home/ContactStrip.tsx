import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { IconWhats, IconInsta, IconFacebook, IconArrowRight } from '@/components/ui/icons';
import { CONTACT } from '@/config';

/** Seção final da home: contato rápido + redes sociais. */
export function ContactStrip() {
  return (
    <section className="relative overflow-hidden bg-magenta-600 py-14 text-white">
      <div className="container-site flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl uppercase sm:text-3xl">
            Fale com a AFASPA
          </h2>
          <p className="mt-3 text-magenta-100">
            Tire dúvidas, faça sugestões ou fale com a secretaria. Estamos à
            disposição da categoria em todo o Pará.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer">
            <Button variant="white" size="lg">
              <IconWhats className="h-5 w-5" /> WhatsApp
            </Button>
          </a>
          <Link to="/contato">
            <Button variant="ghost" size="lg">
              Página de contato <IconArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white/40 hover:bg-white/10"
            >
              <IconInsta className="h-5 w-5" />
            </a>
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white/40 hover:bg-white/10"
            >
              <IconFacebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}