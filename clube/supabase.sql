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

-- =========================================================
-- CARTÃO DO CLUBE (fidelidade com nome e WhatsApp)
-- O jogador salva o próprio cartão por uma função com "segredo"
-- (só o celular dele sabe), e recupera noutro celular com WhatsApp + código.
-- Só o dono, logado, lê a lista.
-- Depois de rodar: em Authentication > Users crie o usuário do dono (e-mail e senha)
-- e em Authentication > Providers > Email desligue "Allow new users to sign up".
-- =========================================================
create table if not exists socios (
  id          text primary key,           -- id do perfil gerado no celular
  segredo     text not null,              -- só o celular do jogador conhece
  codigo      text not null unique,       -- código do cartão, ex.: ONC-4F7
  nome        text not null,
  whats       text not null,              -- só dígitos, com DDD
  aceite      timestamptz not null default now(),
  dados       jsonb not null default '{}',-- brasas, noites, álbum, trocas, recordes
  brasas      int  not null default 0,
  total       int  not null default 0,
  noites      int  not null default 0,
  ultima_noite date,
  figurinhas  int  not null default 0,
  criado      timestamptz not null default now(),
  atualizado  timestamptz not null default now()
);
create index if not exists socios_whats on socios (whats);
alter table socios enable row level security;

-- o dono (usuário logado) lê e pode apagar cadastros a pedido do cliente
drop policy if exists "dono le" on socios;
create policy "dono le" on socios for select to authenticated using (true);
drop policy if exists "dono apaga" on socios;
create policy "dono apaga" on socios for delete to authenticated using (true);

create or replace function salvar_socio(p_id text, p_segredo text, p_codigo text, p_nome text, p_whats text, p_dados jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare atual socios%rowtype;
begin
  if char_length(p_nome) not between 2 and 40 or p_whats !~ '^[0-9]{10,11}$' or char_length(p_segredo) < 16 then
    raise exception 'dados inválidos';
  end if;
  select * into atual from socios where id = p_id;
  if found and atual.segredo <> p_segredo then raise exception 'cartão de outro aparelho'; end if;
  insert into socios (id, segredo, codigo, nome, whats, dados, brasas, total, noites, ultima_noite, figurinhas, atualizado)
  values (p_id, p_segredo, p_codigo, p_nome, p_whats, p_dados,
          coalesce((p_dados->>'brasas')::int,0), coalesce((p_dados->>'total')::int,0),
          coalesce(jsonb_array_length(p_dados->'noites'),0),
          (select max(x)::date from jsonb_array_elements_text(coalesce(p_dados->'noites','[]')) x),
          (select count(*) from jsonb_object_keys(coalesce(p_dados->'album','{}'))), now())
  on conflict (id) do update set nome=excluded.nome, whats=excluded.whats, dados=excluded.dados,
    brasas=excluded.brasas, total=excluded.total, noites=excluded.noites, ultima_noite=excluded.ultima_noite,
    figurinhas=excluded.figurinhas, atualizado=now();
end $$;

-- recuperar noutro celular: precisa do WhatsApp E do código do cartão
create or replace function recuperar_socio(p_whats text, p_codigo text)
returns table (id text, segredo text, nome text, dados jsonb)
language sql security definer set search_path = public as $$
  select id, segredo, nome, dados from socios where whats = p_whats and codigo = upper(p_codigo) limit 1;
$$;

revoke all on function salvar_socio(text,text,text,text,text,jsonb) from public;
revoke all on function recuperar_socio(text,text) from public;
grant execute on function salvar_socio(text,text,text,text,text,jsonb) to anon;
grant execute on function recuperar_socio(text,text) to anon;

-- Limpeza opcional: apaga notas com mais de 60 dias.
-- delete from placar where noite < current_date - 60;
