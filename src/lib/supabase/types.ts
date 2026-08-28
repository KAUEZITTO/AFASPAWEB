// ============================================================
//  Tipos de dados que espelham as tabelas do schema.sql
// ============================================================

export type StatusCurso = 'em_breve' | 'aberto' | 'encerrado';
export type StatusAssociado = 'pendente' | 'ativo' | 'suspenso';
export type Modalidade = 'presencial' | 'online' | 'hibrido';

export interface Noticia {
  id: string;
  titulo: string;
  slug?: string;
  resumo?: string;
  conteudo: string;
  imagem_url?: string | null;
  autor?: string;
  publicada?: boolean;
  criado_em?: string;
}

export interface Curso {
  id: string;
  titulo: string;
  slug?: string;
  descricao?: string;
  professor?: string;
  carga_horaria?: string;
  data_inicio?: string | null;
  data_fim?: string | null;
  horario?: string;
  local?: string;
  modalidade?: Modalidade;
  vagas?: number | null;
  valor?: number;
  status: StatusCurso;
  capa_url?: string | null;
  criado_em?: string;
}

export interface InscricaoCurso {
  id?: string;
  curso_id: string;
  user_id?: string | null;
  nome: string;
  cpf?: string;
  email: string;
  telefone?: string;
  numero_crf?: string;
  is_associado?: boolean;
  status?: string;
  criado_em?: string;
}

export interface Associado {
  id?: string;
  user_id?: string | null;
  nome: string;
  cpf?: string;
  email?: string;
  telefone?: string;
  numero_crf?: string;
  natural_de?: string;
  cargo?: string;
  endereco?: string;
  cidade?: string;
  uf?: string;
  foto_url?: string | null;
  status?: StatusAssociado;
  matricula?: string;
  criado_em?: string;
}

export interface Parceiro {
  id: string;
  nome: string;
  categoria?: string;
  descricao?: string;
  beneficios?: string;
  logo_url?: string | null;
  site_url?: string;
  ordem?: number;
  ativo?: boolean;
  exclusivo_associado?: boolean;
  criado_em?: string;
}

export interface MensagemContato {
  id?: string;
  nome: string;
  email: string;
  assunto?: string;
  mensagem: string;
  lida?: boolean;
  criado_em?: string;
}

export interface SolicitacaoJuridica {
  id?: string;
  user_id?: string;
  titulo?: string;
  descricao?: string;
  status?: string;
  resposta?: string;
  criado_em?: string;
}

export interface SolicitacaoDocumento {
  id?: string;
  user_id?: string;
  tipo?: string;
  descricao?: string;
  status?: string;
  criado_em?: string;
}

/** Perfil retornado pelo Supabase Auth. */
export interface Profile {
  id: string;
  nome?: string;
  email?: string;
  papel?: 'associado' | 'admin';
}

export interface AssociadoComUser extends Associado {
  email_login?: string;
}