// ============================================================
//  DADOS DE DEMONSTRAÇÃO (modo mock / sem Supabase)
//  Estes conteúdos espelham o que estará no banco de dados.
// ============================================================
import type { Noticia, Curso, Parceiro, MensagemContato } from './types';

export const mockNoticias: Noticia[] = [
  {
    id: 'n1',
    titulo: 'AFASPA promove Congresso Farmacêutico no Pará',
    slug: 'congresso-farmaceutico-para',
    resumo:
      'A maior reunião de farmacêuticos do estado discutirá inovação, regulamentação e carreira profissional.',
    conteudo:
      'O Congresso Farmacêutico reunirá profissionais de todo o Pará para debater novidades em farmácia clínica, regulação e carreira. Haverá palestras, mesas-redondas e networking com grandes nomes da área. As inscrições para associados terão desconto especial.\n\nSerão três dias de programação com temas como prescrição farmacêutica, saúde estética, farmácia clínica e gestão. Ao final, os participantes receberão certificado de horas complementares.',
    autor: 'Assessoria AFASPA',
    publicada: true,
    criado_em: '2026-08-10T10:00:00.000Z',
  },
  {
    id: 'n2',
    titulo: 'Novos benefícios disponíveis para associados',
    slug: 'novos-beneficios-associados',
    resumo:
      'Parcerias renovadas com óticas, laboratórios e serviços jurídicos exclusivos para a categoria.',
    conteudo:
      'A AFASPA renovou convênios e agora oferece descontos exclusivos aos associados em consultas, exames, óticas e assessoria jurídica. Consulte a página de parcerias para conhecer todos os benefícios e como usá-los.',
    autor: 'Assessoria AFASPA',
    publicada: true,
    criado_em: '2026-07-28T10:00:00.000Z',
  },
  {
    id: 'n3',
    titulo: 'Serviços jurídicos ofertados pela AFASP-PA',
    slug: 'servicos-juridicos-afaspa',
    resumo:
      'Orientações nas áreas trabalhista, previdenciária e cível para farmacêuticos associados.',
    conteudo:
      'Nossa equipe jurídica auxilia associados em questões de vínculo de trabalho, pisos salariais, defesa profissional e consultas previdenciárias. Solicite a orientação pelo portal do associado e acompanhe o andamento das solicitações.',
    publicada: true,
    criado_em: '2026-07-15T10:00:00.000Z',
  },
  {
    id: 'n4',
    titulo: 'AFASPA participa de audiência sobre valorização profissional',
    slug: 'valorizacao-profissional',
    resumo:
      'Presidente representa a categoria em encontro com o poder público para debater piso e condições de trabalho.',
    conteudo:
      'A diretoria esteve presente em audiência pública para discutir a valorização do farmacêutico no estado, incluindo piso salarial e condições de trabalho nas farmácias de todo o Pará.',
    publicada: true,
    criado_em: '2026-06-20T10:00:00.000Z',
  },
];

export const mockCursos: Curso[] = [
  {
    id: 'c1',
    titulo: 'Curso de Saúde Estética Segura',
    slug: 'saude-estetica-segura',
    descricao:
      'Capacitação sobre procedimentos estéticos seguros realizados por farmacêuticos, dentro da regulamentação vigente.',
    professor: 'Prof. Dra. Ana Medeiros',
    carga_horaria: '12h',
    data_inicio: '2026-09-15',
    horario: '08:00 - 12:00',
    local: 'Auditório AFASPA - Belém/PA',
    modalidade: 'presencial',
    vagas: 60,
    valor: 150,
    status: 'aberto',
    criado_em: '2026-08-01T08:00:00.000Z',
  },
  {
    id: 'c2',
    titulo: 'Atualização em Farmacologia Clínica',
    slug: 'farmacologia-clinica',
    descricao:
      'Curso voltado ao acompanhamento farmacoterapêutico e à prescrição de medicamentos isentos de prescrição, na modalidade online ao vivo.',
    professor: 'Prof. Dr. Carlos Nunes',
    carga_horaria: '20h',
    data_inicio: '2026-09-05',
    horario: '19:00 - 22:00',
    local: 'Online (ao vivo)',
    modalidade: 'online',
    vagas: 80,
    valor: 120,
    status: 'aberto',
    criado_em: '2026-07-25T08:00:00.000Z',
  },
  {
    id: 'c3',
    titulo: 'Seminário de Carreira e Empreendedorismo',
    slug: 'seminario-carreira',
    descricao:
      'Palestras sobre gestão de farmácias, novas oportunidades e empreendedorismo para farmacêuticos no estado.',
    professor: 'Vários palestrantes',
    carga_horaria: '8h',
    data_inicio: '2026-07-20',
    horario: '09:00 - 17:00',
    local: 'Auditório AFASPA - Belém/PA',
    modalidade: 'presencial',
    vagas: 50,
    valor: 0,
    status: 'encerrado',
    criado_em: '2026-06-10T08:00:00.000Z',
  },
  {
    id: 'c4',
    titulo: 'Workshop de Farmácia Clínica e Prescrição',
    slug: 'workshop-farmacia-clinica',
    descricao:
      'Workshop prático de acompanhamento farmacoterapêutico, dispensação e prescrição farmacêutica.',
    professor: 'Prof. Msc. Paula Ferreira',
    carga_horaria: '16h',
    data_inicio: '2026-10-01',
    horario: '08:00 - 12:00',
    local: 'Online (ao vivo)',
    modalidade: 'hibrido',
    vagas: 70,
    valor: 180,
    status: 'em_breve',
    criado_em: '2026-08-18T08:00:00.000Z',
  },
];

export const mockParceiros: Parceiro[] = [
  {
    id: 'p1',
    nome: 'Braga Lentes',
    categoria: 'Ótica',
    descricao: 'Ótica conveniada para associados.',
    beneficios: 'Desconto de 20% em armações e lentes para associados.',
    site_url: 'https://www.exemplo.com.br',
    ordem: 1,
    ativo: true,
  },
  {
    id: 'p2',
    nome: 'Castilla',
    categoria: 'Laboratório',
    descricao: 'Convênio laboratorial para exames com preço especial.',
    beneficios: 'Tabela diferenciada de exames para associados e dependentes.',
    site_url: 'https://www.exemplo.com',
    ordem: 2,
    ativo: true,
  },
  {
    id: 'p3',
    nome: 'RB Ótica',
    categoria: 'Ótica',
    descricao: 'Parceiro de óculos e acessórios visuais.',
    beneficios: 'Condições especiais na compra de óculos de grau.',
    site_url: 'https://www.exemplo.com',
    ordem: 3,
    ativo: true,
  },
  {
    id: 'p4',
    nome: 'Serviços Jurídicos AFASP-PA',
    categoria: 'Jurídico',
    descricao: 'Assessoria jurídica exclusiva ao associado.',
    beneficios: 'Orientação em direito trabalhista, previdenciário e fiscal.',
    exclusivo_associado: true,
    ativo: true,
  },
];

export const mockMensagens: MensagemContato[] = [
  {
    id: 'm1',
    nome: 'Farmacêutica Exemplo',
    email: 'exemplo@email.com',
    assunto: 'Dúvida sobre associação',
    mensagem:
      'Gostaria de saber como me associar à AFASPA e quais os benefícios.',
    criado_em: '2026-08-20T08:00:00.000Z',
  },
];