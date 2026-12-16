-- Dán toàn bộ đoạn này vào Supabase > SQL Editor > Run (chỉ cần làm 1 lần).
-- Tạo bảng lưu điểm, mỗi học sinh chỉ đọc/ghi được điểm của chính mình.

create table if not exists public.results (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  exam_id     text not null,
  title       text not null,
  score       numeric(5,2) not null check (score >= 0 and score <= 10),
  topics      jsonb not null default '{}'::jsonb,
  taken_at    timestamptz not null default now()
);
create index if not exists results_user_idx on public.results (user_id, taken_at desc);

alter table public.results enable row level security;

drop policy if exists "doc diem cua minh" on public.results;
create policy "doc diem cua minh" on public.results
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "ghi diem cua minh" on public.results;
create policy "ghi diem cua minh" on public.results
  for insert to authenticated with check ((select auth.uid()) = user_id);
