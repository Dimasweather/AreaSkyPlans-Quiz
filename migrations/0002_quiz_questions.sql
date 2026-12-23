create table if not exists quiz_questions (
  id text primary key,
  prompt text not null,
  category text not null,
  difficulty text not null check (difficulty in ('easy', 'medium', 'hard')),
  choice_a text not null,
  choice_b text not null,
  choice_c text not null,
  choice_d text not null,
  correct_index integer not null check (correct_index between 0 and 3),
  explanation text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create unique index if not exists quiz_questions_category_prompt_idx
  on quiz_questions (category, lower(prompt));

create index if not exists quiz_questions_pick_idx
  on quiz_questions (category, difficulty, active);

create table if not exists quiz_draws (
  id text primary key,
  question_id text not null,
  order_json text not null,
  created_at timestamptz not null default now()
);

create table if not exists quiz_seen (
  player_key text not null,
  question_id text not null,
  seen_at timestamptz not null default now(),
  primary key (player_key, question_id)
);

create index if not exists quiz_seen_player_idx on quiz_seen (player_key);

create table if not exists quiz_jobs (
  id serial primary key,
  status text not null,
  detail text not null default '',
  created_at timestamptz not null default now()
);
