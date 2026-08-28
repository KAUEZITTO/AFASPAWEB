export const SITE_NAME = 'AFASPA';
export const SITE_FULL_NAME =
  'Associação Farmacêutica de Ação Social e Profissional do Pará';

export const CONTACT = {
  phone: '(91) 98917-1450',
  whatsapp: '5591989171450', // formato para link wa.me, sem + e espaços
  email: 'contato@afaspa.org.br',
  address:
    'Travessa Rui Barbosa, 0000 - Bairro de São Brás, Belém/PA - CEP 66000-000',
  instagram: 'https://instagram.com/afasppa',
  facebook: 'https://facebook.com/afaspa',
};

/** Endereço para o mapa incorporado (Google Maps embed sem API). */
export const MAPS_EMBED =
  'https://www.google.com/maps?q=Bel%C3%A9m,PA,Brasil&output=embed';

/** Link atual para o formulário legado de associação (Google Forms). */
export const LEGACY_ASSOCIE_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSdUdqQ7YohvcCGGSqS6Tmkmf7rHu/viewform';

export type SiteConfig = typeof import('@/config');
export default {
  SITE_NAME,
  SITE_FULL_NAME,
  CONTACT,
  MAPS_EMBED,
  LEGACY_ASSOCIE_FORM,
};