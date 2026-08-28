-- ============================================================
--  SEED - Dados de demonstração da AFASPA
--  Execute após o schema.sql para popular conteúdos de exemplo.
--  DELETE tudo antes de rodar em produção.
-- ============================================================

-- Notícias de exemplo
insert into public.noticias (titulo, slug, resumo, conteudo, autor) values
('AFASPA promove Congresso Farmacêutico no Pará', 'congresso-farmaceutico-para',
 'A maior reunião de farmacêuticos do estado discutirá inovação e regulamentação da profissão.',
 'O Congresso Farmacêutico reunirá profissionais de todo o Pará para debater novidades em farmácia clínica, regulação e carreira. Haverá palestras, mesas-redondas e networking com grandes nomes da área.',
 ''),
('Novos benefícios para associados estão disponíveis', 'novos-beneficios-associados',
 'Parcerias renovadas com óticas, laboratórios e serviços jurídicos exclusivos.',
 'A AFASPA renovou convênios e agora oferece descontos exclusivos aos associados em consultas, exames, óticas e assessoria jurídica. Consulte a página de parcerias para mais detalhes.',
 ''),
('Serviços jurídicos ofertados pela AFASP-PA', 'servicos-juridicos-afaspa',
 'Orientações nas áreas trabalhista, previdenciária e cível para farmacêuticos.',
 'Nossa equipe jurídica auxilia associados em questões de vínculo de trabalho, pisos salariais, defesa profissional e consultas previdenciárias. Solicite orientação pela área do associado.',
 '');

-- Cursos/eventos de exemplo
insert into public.cursos (titulo, slug, descricao, professor, carga_horaria, data_inicio, horario, local, modalidade, vagas, valor, status) values
('Curso de Saúde Estética Segura', 'saude-estetica-segura',
 'Capacitação sobre procedimentos estéticos seguros realizados por farmacêuticos, dentro da regulamentação vigente.',
 'Prof. Dra. Ana Medeiros', '12h', current_date + interval '15 day', '08:00 - 12:00', 'Auditório AFASPA - Belém/PA', 'presencial', 60, 150.00, 'aberto'),
('Atualização em Farmacologia Clínica', 'farmacologia-clinica',
 'Atualização voltada ao acompanhamento farmacoterapêutico e prescrição de medicamentos isentos de prescrição.',
 'Prof. Dr. Carlos Nunes', '20h', current_date + interval '8 day', '19:00 - 22:00', 'Online (ao vivo)', 'online', 80, 120.00, 'aberto'),
('Seminário de Carreira e Empreendedorismo', 'seminario-carreira',
 'Palestras sobre gestão de farmácias, franquias e novas oportunidades de atuação profissional no estado.',
 'Vários palestrantes', '8h', current_date - interval '10 day', '09:00 - 17:00', 'Auditório AFASPA - Belém/PA',
 'presencial', 50, 0.00, 'encerrado');

-- Parceiros/benefícios de exemplo
insert into public.parceiros (nome, categoria, descricao, beneficios, site_url, ordem) values
('Braga Lentes', 'Ótica', 'Ótica conveniada para associados.',
 'Desconto de 20% em armações e lentes para associados.', 'https://www.exemplo.com.br', 1),
('Castilla', 'Laboratório', 'Convênio laboratorial para exames com preço especial.',
 'Tabela diferenciada de exames para associados e dependentes.', 'https://www.exemplo.com', 2),
('RB Ótica', 'Ótica', 'Parceiro de óculos e acessórios visuais.',
 'Condições especiais na compra de óculos de grau.', 'https://www.exemplo.com', 3),
('Serviços Jurídicos AFASP-PA', 'Jurídico', 'Assessoria jurídica exclusiva.',
 'Orientação em direito trabalhista, previdenciário e fiscal.', '', true);

-- Mensagem de contato de exemplo
insert into public.mensagens_contato (nome, email, assunto, mensagem) values
('Farmacêutica Exemplo', 'exemplo@email.com', 'Dúvida sobre associação', 'Gostaria de saber como me associar à AFASPA e quais os benefícios.');