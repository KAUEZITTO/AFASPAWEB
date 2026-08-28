-- ============================================================
--  AFASPA - Schema do banco de dados (Supabase / Postgres)
--  Execute este arquivo no SQL Editor do painel do Supabase.
--  Ordem: configure Auth -> crie as tabelas -> aplique RLS.
-- ============================================================

-- ============================================
-- 1. EXTENSÕES (para gerar UUIDs)
-- ============================================
create extension if not exists "pgcrypto";

-- ============================================
-- 2. TIPOS ENUM
-- ============================================
create type status_curso as enum ('em_breve', 'aberto', 'encerrado');
create type status_inscricao as enum ('pendente', 'confirmada', 'cancelada');
create type status_associado as enum ('pendente', 'ativo', 'suspenso');

-- ============================================
-- 3. PERFIL DE USUÁRIO (espelha auth.users, criado por trigger)
-- ============================================
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  nome        text not null,
  email       text,
  papel       text not null default 'associado', -- 'associado' | 'admin'
  criado_em   timestamptz default now()
);

-- Trigger: cria o perfil automaticamente quando um usuário se cadastra
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, nome, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome', 'Associado'), new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================
-- 4. ASSOCIADOS (dados cadastrais + aprovação)
-- ============================================
create table public.associados (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid unique references auth.users (id) on delete set null,
  nome          text not null,
  cpf           text,
  email         text,
  telefone      text,
  numero_crf    text,
  natural_de    text,
  cargo         text,
  endereco      text,
  cidade        text,
  uf            text default 'PA',
  foto_url      text,
  status        status_associado not null default 'pendente',
  matricula     text,                          -- número do associado (carteirinha)
  data_aprovacao timestamptz,
  criado_em     timestamptz default now()
);

-- ============================================
-- 5. NOTÍCIAS
-- ============================================
create table public.noticias (
  id          uuid primary key default gen_random_uuid(),
  titulo      text not null,
  slug        text unique,
  resumo      text,
  conteudo    text not null,
  imagem_url  text,
  autor       text,
  publicada   boolean default true,
  criado_em   timestamptz default now(),
  atualizado_em timestamptz default now()
);

-- ============================================
-- 6. CURSOS / EVENTOS
-- ============================================
create table public.cursos (
  id            uuid primary key default gen_random_uuid(),
  titulo        text not null,
  slug          text,
  descricao     text,
  professor     text,
  carga_horaria text,
  data_inicio   date,
  data_fim      date,
  horario       text,
  local         text,
  modalidade    text default 'presencial',   -- 'presencial' | 'online' | 'hibrido'
  vagas         int,
  valor         numeric(10,2) default 0,
  status        status_curso not null default 'em_breve',
  capa_url      text,
  criado_em     timestamptz default now()
);
-- ============================================
-- 7. INSCRIÇÕES EM CURSOS
-- ============================================
create table public.inscricoes_cursos (
  id          uuid primary key default gen_random_uuid(),
  curso_id    uuid references public.cursos (id) on delete cascade,
  user_id     uuid references auth.users (id) on delete set null,
  nome        text not null,
  cpf         text,
  email       text not null,
  telefone    text,
  numero_crf  text,
  is_associado boolean default false,
  status      status_inscricao default 'pendente',
  criado_em   timestamptz default now()
);

-- ============================================
-- 8. PARCEIROS / BENEFÍCIOS
-- ============================================
create table public.parceiros (
  id            uuid primary key default gen_random_uuid(),
  nome          text not null,
  categoria     text,
  descricao     text,
  beneficios    text,
  logo_url      text,
  site_url      text,
  ordem         int default 0,
  ativo         boolean default true,
  exclusivo_associado boolean default false,
  criado_em     timestamptz default now()
);

-- ============================================
-- 9. MENSAGENS DE CONTATO (site público)
-- ============================================
create table public.mensagens_contato (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null,
  email       text not null,
  assunto     text,
  mensagem    text not null,
  lida        boolean default false,
  criado_em   timestamptz default now()
);

-- ============================================
-- 10. SOLICITAÇÕES JURÍDICAS (área do associado)
-- ============================================
create table public.solicitacoes_juridicas (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users (id) on delete cascade,
  titulo      text,
  descricao   text,
  status      text default 'aberta', -- 'aberta' | 'em_atendimento' | 'resolvida'
  resposta    text,
  criado_em   timestamptz default now()
);

-- ============================================
-- 11. COMUNICADO DE AUSÊNCIA / PEDIDOS DE DOCUMENTOS
-- ============================================
create table public.solicitacoes_documentos (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users (id) on delete cascade,
  tipo        text,
  descricao   text,
  status      text default 'pendente',
  criado_em   timestamptz default now()
);
-- ============================================
-- 12. ROW LEVEL SECURITY (RLS)
-- ============================================
alter table public.profiles enable row level security;
alter table public.associados enable row level security;
alter table public.noticias enable row level security;
alter table public.cursos enable row level security;
alter table public.inscricoes_cursos enable row level security;
alter table public.parceiros enable row level security;
alter table public.mensagens_contato enable row level security;
alter table public.solicitacoes_juridicas enable row level security;
alter table public.solicitacoes_documentos enable row level security;

-- Conteúdo público visível para todos
create policy "noticias publicas" on public.noticias for select using (publicada = true);
create policy "cursos publicos"    on public.cursos  for select using (true);
create policy "parceiros publicos" on public.parceiros for select using (ativo = true);

-- Associado pode ver/editar apenas os próprios dados
create policy "associado_ver_proprio"  on public.associados for select using (auth.uid() = user_id);
create policy "associado_editar_proprio" on public.associados for update using (auth.uid() = user_id);
create policy "associado_inserir"      on public.associados for insert with check (auth.uid() = user_id);

-- Inscrições: público pode inserir; usuário logado vê as próprias
create policy "inscricao_inserir" on public.inscricoes_cursos for insert with check (true);
create policy "inscricao_ver_propria" on public.inscricoes_cursos for select using (auth.uid() = user_id);

-- Mensagens de contato: qualquer um pode inserir, só admin lê
create policy "mensagem_inserir" on public.mensagens_contato for insert with check (true);

-- Solicitações: associado vê/cria as próprias
create policy "juridica_inserir" on public.solicitacoes_juridicas for insert with check (auth.uid() = user_id);
create policy "juridica_ver_propria" on public.solicitacoes_juridicas for select using (auth.uid() = user_id);
create policy "doc_inserir" on public.solicitacoes_documentos for insert with check (auth.uid() = user_id);
create policy "doc_ver_propria" on public.solicitacoes_documentos for select using (auth.uid() = user_id);

-- ============================================
-- 13. FUNÇÃO PARA VERIFICAR SE O USUÁRIO É ADMIN
-- ============================================
create or replace function public.is_admin()
returns boolean
language sql security definer set search_path = public
as $$
  select coalesce((select papel = 'admin' from public.profiles where id = auth.uid()), false);
$$;

-- Admin: acesso amplo a tudo
create policy "admin_tudo_associados"  on public.associados for all using (public.is_admin());
create policy "admin_tudo_noticias"    on public.noticias  for all using (public.is_admin());
create policy "admin_tudo_cursos"      on public.cursos    for all using (public.is_admin());
create policy "admin_tudo_inscricoes"  on public.inscricoes_cursos for all using (public.is_admin());
create policy "admin_tudo_parceiros"   on public.parceiros for all using (public.is_admin());
create policy "admin_tudo_mensagens"   on public.mensagens_contato for all using (public.is_admin());
create policy "admin_tudo_juridicas"   on public.solicitacoes_juridicas for all using (public.is_admin());
create policy "admin_tudo_documentos"  on public.solicitacoes_documentos for all using (public.is_admin());