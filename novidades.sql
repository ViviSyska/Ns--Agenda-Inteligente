-- NS Agenda Inteligente — novidades (rode uma vez no Supabase › SQL Editor)
-- 1) Respostas rápidas das mensagens: passam a valer no celular e no computador
-- 2) Horário por dia da semana (ex.: sábado até 16h, domingo fechado)
-- Só ACRESCENTA duas colunas na tabela de configurações. Não apaga nem altera nada que já existe.

alter table public.configuracoes add column if not exists respostas_rapidas jsonb;
alter table public.configuracoes add column if not exists horario_semana   jsonb;

comment on column public.configuracoes.respostas_rapidas is 'Lista de respostas rápidas das mensagens (array de textos)';
comment on column public.configuracoes.horario_semana   is 'Horário por dia da semana: {"0":{"fechado":true},"1":{"ab":"08:00","fe":"19:00"},...} (0 = domingo)';

-- avisa a API do Supabase das colunas novas
notify pgrst, 'reload schema';
