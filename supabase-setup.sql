-- Dán toàn bộ đoạn này vào Supabase > SQL Editor > Run. Chạy lại nhiều lần cũng không mất dữ liệu.
-- Học sinh chỉ đọc/ghi được thông tin và điểm của chính mình. Giáo viên đọc được của mọi học sinh.

create extension if not exists pgcrypto with schema extensions;

/* ---------- Bảng ---------- */
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null default '',
  name        text not null check (char_length(name) between 1 and 40),
  cls         text not null default '' check (char_length(cls) <= 12),
  school      text not null default '' check (char_length(school) <= 60),
  created_at  timestamptz not null default now(),
  last_seen   timestamptz not null default now()
);

-- Tỉnh/Thành phố sinh sống (thêm sau, nên kho đã tạo từ trước cũng được bổ sung).
alter table public.profiles add column if not exists province text not null default '' check (char_length(province) <= 40);

create table if not exists public.teachers (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create table if not exists public.results (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  exam_id     text not null check (char_length(exam_id) <= 40),
  title       text not null check (char_length(title) <= 120),
  score       numeric(5,2) not null check (score >= 0 and score <= 10),
  topics      jsonb not null default '{}'::jsonb check (pg_column_size(topics) <= 4000),
  taken_at    timestamptz not null default now(),
  unique (user_id, exam_id, taken_at)
);
create index if not exists results_user_idx on public.results (user_id, taken_at desc);

/* ---------- Tạo hồ sơ khi học sinh đăng kí ---------- */
create or replace function public.tao_ho_so() returns trigger
language plpgsql security definer set search_path = '' as $$
declare m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  insert into public.profiles (id, email, name, cls, school, province) values (
    new.id, coalesce(new.email, ''),
    coalesce(nullif(left(btrim(m->>'name'), 40), ''), 'Học sinh'),
    upper(left(btrim(coalesce(m->>'cls', '')), 12)),
    left(btrim(coalesce(m->>'school', '')), 60),
    left(btrim(coalesce(m->>'province', '')), 40)
  ) on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists tao_ho_so on auth.users;
create trigger tao_ho_so after insert on auth.users for each row execute function public.tao_ho_so();

/* ---------- Hàm web gọi ---------- */
create or replace function public.is_teacher() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.teachers where user_id = (select auth.uid()))
$$;

-- Ghi lại lần vào gần nhất.
create or replace function public.ghi_lan_vao() returns void
language sql security definer set search_path = '' as $$
  update public.profiles set last_seen = now() where id = (select auth.uid())
$$;

-- Giáo viên đặt lại mật khẩu cho học sinh quên; máy cũ của em bị đăng xuất.
create or replace function public.dat_lai_mat_khau(hoc_sinh uuid, mat_khau text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_teacher() then raise exception 'chi_giao_vien'; end if;
  if exists (select 1 from public.teachers where user_id = hoc_sinh) then raise exception 'khong_phai_hoc_sinh'; end if;
  if mat_khau is null or char_length(mat_khau) < 6 or octet_length(mat_khau) > 72 then raise exception 'mat_khau_ngan'; end if;
  update auth.users set encrypted_password = extensions.crypt(mat_khau, extensions.gen_salt('bf', 10)), updated_at = now() where id = hoc_sinh;
  if not found then raise exception 'khong_tim_thay'; end if;
  delete from auth.sessions where user_id = hoc_sinh;
end $$;

-- Xoá hẳn tài khoản và điểm: học sinh xoá của mình, giáo viên xoá của học sinh.
create or replace function public.xoa_tai_khoan(ai uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if (select auth.uid()) is null or ai is null then raise exception 'chua_dang_nhap'; end if;
  if ai <> (select auth.uid()) and (not public.is_teacher() or exists (select 1 from public.teachers where user_id = ai)) then
    raise exception 'khong_co_quyen';
  end if;
  delete from auth.users where id = ai;
end $$;

-- CHỈ chạy từ SQL Editor: select lam_giao_vien('email của thầy cô');
create or replace function public.lam_giao_vien(thu text) returns text
language plpgsql security definer set search_path = '' as $$
declare i uuid;
begin
  select id into i from public.profiles where email = lower(btrim(thu));
  if i is null then return 'Không tìm thấy email này. Hãy tạo tài khoản trên web trước.'; end if;
  insert into public.teachers values (i) on conflict do nothing;
  return 'Xong. Mở lại web là thấy danh sách học sinh.';
end $$;

/* ---------- Danh sách học sinh kèm tổng kết điểm (theo quyền của người xem) ---------- */
create or replace view public.danh_sach_hoc_sinh with (security_invoker = true) as
  select p.id, p.email, p.name, p.cls, p.school, p.created_at, p.last_seen,
         count(r.id)::int as so_bai, max(r.score) as cao_nhat, round(avg(r.score), 2) as trung_binh,
         (array_agg(r.score order by r.taken_at desc) filter (where r.id is not null))[1] as gan_nhat,
         max(r.taken_at) as lam_luc, p.province
  from public.profiles p left join public.results r on r.user_id = p.id
  where not exists (select 1 from public.teachers t where t.user_id = p.id)
  group by p.id;

/* ---------- Quyền ---------- */
alter table public.profiles enable row level security;
alter table public.teachers enable row level security;
alter table public.results  enable row level security;

revoke all on public.profiles, public.teachers, public.results, public.danh_sach_hoc_sinh from anon, authenticated;
grant select on public.profiles, public.teachers, public.results, public.danh_sach_hoc_sinh to authenticated;
grant update (name, cls, school, province) on public.profiles to authenticated;
grant insert (exam_id, title, score, topics, taken_at) on public.results to authenticated;

drop policy if exists "xem ho so" on public.profiles;
create policy "xem ho so" on public.profiles for select to authenticated
  using ((select auth.uid()) = id or (select public.is_teacher()));
drop policy if exists "sua ho so cua minh" on public.profiles;
create policy "sua ho so cua minh" on public.profiles for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "giao vien xem giao vien" on public.teachers;
create policy "giao vien xem giao vien" on public.teachers for select to authenticated
  using ((select public.is_teacher()));

drop policy if exists "doc diem cua minh" on public.results;
drop policy if exists "doc diem" on public.results;
create policy "doc diem" on public.results for select to authenticated
  using ((select auth.uid()) = user_id or (select public.is_teacher()));
drop policy if exists "ghi diem cua minh" on public.results;
create policy "ghi diem cua minh" on public.results for insert to authenticated
  with check ((select auth.uid()) = user_id);

revoke execute on function public.tao_ho_so(), public.is_teacher(), public.ghi_lan_vao(), public.dat_lai_mat_khau(uuid, text),
  public.xoa_tai_khoan(uuid), public.lam_giao_vien(text) from public, anon, authenticated;
grant execute on function public.is_teacher(), public.ghi_lan_vao(), public.dat_lai_mat_khau(uuid, text), public.xoa_tai_khoan(uuid) to authenticated;
