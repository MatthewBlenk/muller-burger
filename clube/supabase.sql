-- Clube da Onça · Müller Burger — placar por mesa e por noite
-- Como usar: crie um projeto grátis em supabase.com, abra o SQL Editor, cole tudo e rode.
-- Depois copie "Project URL" e "anon public key" para CFG.backend em clube.js.

create table if not exists placar (
  id       bigserial primary key,
  noite    date not null,           -- a noite vai das 6h às 6h do dia seguinte
  mesa     int  not null,
  turma    text not null,           -- grupo que ocupou a mesa (cada turma tem placar próprio)
  turma_inicio timestamptz not null,
  jogador  text not null,           -- id aleatório gerado no celular (sem dado pessoal)
  nome     text not null,           -- apelido
  jogo     text not null,
  nota     int  not null,           -- 0 a 1000
  criado   timestamptz not null default now()
);
create index if not exists placar_noite on placar (noite);

alter table placar enable row level security;

drop policy if exists "registrar nota" on placar;
create policy "registrar nota" on placar for insert to anon
  with check (
    noite between current_date - 1 and current_date + 1
    and mesa between 1 and 999
    and char_length(nome) between 1 and 16
    and jogo in ('torre','chapa','motoboy','palavra')
    and nota between 0 and 1000
  );
-- Sem SELECT direto na tabela: a leitura pública é pela view abaixo.

-- Melhor nota de cada jogador em cada jogo, por noite. O site soma e tira as médias.
create or replace view placar_notas as
  select noite, mesa, turma, min(turma_inicio) as turma_inicio, jogador, max(nome) as nome, jogo, max(nota)::int as nota
  from placar
  group by noite, mesa, turma, jogador, jogo;

-- PENDENTE (próxima etapa): tabela 'turmas' para os celulares saberem qual turma está
-- ativa em cada mesa e para o botão Fechar do caixa valer em todos os aparelhos.
-- Hoje esse registro de turmas fica no navegador (clube.js, objeto 'turmas').

grant select on placar_notas to anon;

-- Limpeza opcional: apaga notas com mais de 60 dias.
-- delete from placar where noite < current_date - 60;
