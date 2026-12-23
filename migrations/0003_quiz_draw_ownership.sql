-- Bind every quiz draw to the verified account that requested it.
alter table quiz_draws add column if not exists player_key text;
update quiz_draws set player_key = 'legacy-unowned' where player_key is null;
alter table quiz_draws alter column player_key set not null;
create index if not exists quiz_draws_player_idx on quiz_draws (player_key);
