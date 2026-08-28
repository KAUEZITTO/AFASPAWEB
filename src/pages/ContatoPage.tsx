import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PageHeader } from '@/components/lib/PageHeader';
import { Seo } from '@/components/lib/Seo';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { IconPhone, IconMail, IconPin, IconWhats, IconInsta, IconFacebook } from '@/components/ui/icons';
import { enviarMensagemContato } from '@/lib/api/contact';
import { CONTACT, MAPS_EMBED } from '@/config';

const contatoSchema = z.object({
  nome: z.string().min(3, 'Informe seu nome'),
  email: z.string().email('E-mail inválido'),
  assunto: z.string().min(3, 'Escolha um assunto'),
  mensagem: z.string().min(10, 'Escreva uma mensagem mais completa'),
});
type ContatoForm = z.infer<typeof contatoSchema>;

/** Página de contato com formulário, endereço e mapa. */
export function ContatoPage() {
  const [enviado, setEnviado] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContatoForm>({ resolver: zodResolver(contatoSchema) });

  async function onSubmit(data: ContatoForm) {
    await enviarMensagemContato(data);
    setEnviado(true);
  }

  return (
    <>
      <Seo
        title="Contato | AFASPA"
        description="Fale com a AFASPA: endereço, telefone, WhatsApp, e-mail e formulário de contato."
      />
      <PageHeader
        eyebrow="Fale conosco"
        title="Contato"
        subtitle="Estamos à disposição da categoria em todo o Pará."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Formulário */}
          <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="font-display text-xl uppercase text-navy-900">Envie uma mensagem</h2>
            {enviado ? (
              <div className="mt-6 rounded-xl bg-emerald-50 p-6 text-center">
                <p className="font-bold text-emerald-700">Mensagem enviada!</p>
                <p className="mt-1 text-sm text-emerald-700/80">
                  Obrigado pelo contato. Nossa equipe responderá em breve.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
                <Input label="Nome" required placeholder="Seu nome" error={errors.nome?.message} {...register('nome')} />
                <Input label="E-mail" type="email" required placeholder="voce@email.com" error={errors.email?.message} {...register('email')} />
                <Select label="Assunto" required error={errors.assunto?.message} {...register('assunto')}>
                  <option value="">Selecione...</option>
                  <option value="Associação">Associação</option>
                  <option value="Cursos e eventos">Cursos e eventos</option>
                  <option value="Serviços jurídicos">Serviços jurídicos</option>
                  <option value="Parcerias">Parcerias</option>
                  <option value="Outros">Outros</option>
                </Select>
                <Textarea label="Mensagem" required placeholder="Escreva sua mensagem..." error={errors.mensagem?.message} {...register('mensagem')} />
                <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
                  {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
                </Button>
              </form>
            )}
          </div>

          {/* Informações de contato + mapa */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-hero-pattern p-6 text-white sm:p-8">
              <h2 className="font-display text-xl uppercase">Informações</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <IconPin className="mt-0.5 shrink-0 text-magenta-300" />
                  <span>{CONTACT.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <IconPhone className="shrink-0 text-magenta-300" />
                  <a href={`tel:91${CONTACT.phone.replace(/\D/g, '')}`} className="hover:text-magenta-300">{CONTACT.phone}</a>
                </li>
                <li className="flex items-center gap-3">
                  <IconMail className="shrink-0 text-magenta-300" />
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-magenta-300">{CONTACT.email}</a>
                </li>
                <li className="flex items-center gap-3">
                  <IconWhats className="shrink-0 text-magenta-300" />
                  <a href={`https://wa.me/${CONTACT.whatsapp}`} className="hover:text-magenta-300">WhatsApp: {CONTACT.phone}</a>
                </li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 hover:bg-magenta-600"><IconInsta /></a>
                <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 hover:bg-magenta-600"><IconFacebook /></a>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 hover:bg-magenta-600"><IconWhats /></a>
              </div>
            </div>

            {/* Mapa incorporado */}
            <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-soft">
              <iframe
                title="Mapa - localização da AFASPA"
                src={MAPS_EMBED}
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}