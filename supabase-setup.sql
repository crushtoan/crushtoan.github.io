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

/* ---------- Điểm tự luận tự chấm và điểm của khách không đăng nhập ----------
   Kho đã tạo từ trước chỉ cần chạy từ đây đến hết tệp. Chạy lại nhiều lần không mất dữ liệu. */
alter table public.results add column if not exists tl     numeric(4,2) check (tl >= 0 and tl <= 10);
alter table public.results add column if not exists tl_max numeric(4,2) check (tl_max > 0 and tl_max <= 10);
alter table public.results add column if not exists tl_o   jsonb check (pg_column_size(tl_o) <= 1000);

-- Học sinh chỉ sửa được điểm tự chấm của mình; điểm máy chấm không ai sửa được qua web.
grant update (tl, tl_max, tl_o) on public.results to authenticated;
drop policy if exists "sua diem tu cham" on public.results;
create policy "sua diem tu cham" on public.results for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Khách: chỉ có mã máy ngẫu nhiên, không có tên hay thông tin nào khác.
create table if not exists public.guest_results (
  may        uuid not null,
  exam_id    text not null check (exam_id ~ '^[a-z0-9-]{1,40}$'),
  score      numeric(4,2) not null check (score >= 0 and score <= 10),
  tl         numeric(4,2) check (tl >= 0 and tl <= 10),
  tl_max     numeric(4,2) check (tl_max > 0 and tl_max <= 10),
  taken_at   timestamptz not null check (taken_at > '2026-01-01'),
  created_at timestamptz not null default now(),
  primary key (may, exam_id, taken_at)
);
create index if not exists guest_results_taken_idx on public.guest_results (taken_at desc);
create index if not exists guest_results_created_idx on public.guest_results (created_at);

alter table public.guest_results enable row level security;
revoke all on public.guest_results from anon, authenticated;
grant select on public.guest_results to authenticated;
drop policy if exists "giao vien xem diem khach" on public.guest_results;
create policy "giao vien xem diem khach" on public.guest_results for select to authenticated
  using ((select public.is_teacher()));

-- Khách chỉ gửi điểm qua hàm này, không đọc được gì. Mỗi máy tối đa 60 bài/ngày, cả web tối đa 3000 bài/ngày.
create or replace function public.ghi_diem_khach(ma uuid, bai jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare moi int;
begin
  if ma is null or bai is null or jsonb_typeof(bai) <> 'array' or jsonb_array_length(bai) > 20 then raise exception 'du_lieu_sai' using errcode = '22023'; end if;
  insert into public.guest_results as g (may, exam_id, score, tl, tl_max, taken_at)
    select distinct on (b->>'e', (b->>'t')::timestamptz)
      ma, b->>'e', (b->>'d')::numeric, (b->>'tl')::numeric, (b->>'m')::numeric, (b->>'t')::timestamptz
    from jsonb_array_elements(bai) b where (b->>'t')::timestamptz < now() + interval '1 day'
  on conflict (may, exam_id, taken_at) do update set tl = excluded.tl, tl_max = excluded.tl_max where excluded.tl is not null;
  select count(*) into moi from public.guest_results where may = ma and created_at > now() - interval '1 day';
  if moi > 60 or (select count(*) from public.guest_results where created_at > now() - interval '1 day') > 3000 then
    raise exception 'qua_nhieu';
  end if;
end $$;

-- Xoá điểm khách của một máy: khi em tạo tài khoản (điểm đã chuyển sang tài khoản) hoặc khi thầy xoá.
create or replace function public.xoa_diem_khach(ma uuid) returns void
language sql security definer set search_path = '' as $$
  delete from public.guest_results where may = ma
$$;
revoke execute on function public.ghi_diem_khach(uuid, jsonb), public.xoa_diem_khach(uuid) from public, anon, authenticated;
grant execute on function public.ghi_diem_khach(uuid, jsonb), public.xoa_diem_khach(uuid) to anon, authenticated;
notify pgrst, 'reload schema';


/* ---------- Học sinh báo lỗi đề ----------
   Kho đã tạo từ trước chỉ cần chạy từ đây đến hết tệp. Chạy lại nhiều lần không mất dữ liệu. */
create table if not exists public.bao_loi (
  id         bigint generated always as identity primary key,
  user_id    uuid references public.profiles(id) on delete set null,   -- khách không đăng nhập thì để trống
  may        uuid,                                                     -- mã máy ngẫu nhiên của khách
  exam_id    text not null check (exam_id ~ '^[a-z0-9-]{1,40}$'),
  cau        text not null default '' check (cau ~ '^((tl)?[1-9][0-9]?)?$'),   -- '5' là câu 5, 'tl2' là câu 2 tự luận, trống là cả đề
  loai       text not null check (loai in ('dapan','de','loigiai','hinh','khac')),
  noi_dung   text not null default '' check (char_length(noi_dung) <= 1000),
  boi_canh   text not null default '' check (char_length(boi_canh) <= 300),   -- em trả lời gì, web chấm gì
  xong       boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists bao_loi_created_idx on public.bao_loi (created_at desc);
create index if not exists bao_loi_user_idx on public.bao_loi (user_id);

alter table public.bao_loi enable row level security;
revoke all on public.bao_loi from anon, authenticated;
grant select, update (xong) on public.bao_loi to authenticated;
drop policy if exists "giao vien xem bao loi" on public.bao_loi;
create policy "giao vien xem bao loi" on public.bao_loi for select to authenticated using ((select public.is_teacher()));
drop policy if exists "giao vien danh dau bao loi" on public.bao_loi;
create policy "giao vien danh dau bao loi" on public.bao_loi for update to authenticated
  using ((select public.is_teacher())) with check ((select public.is_teacher()));

-- Học sinh và khách chỉ gửi qua hàm này, không đọc được gì. Mỗi người tối đa 30 lần/ngày, cả web tối đa 500 lần/ngày.
-- Trả về số lần báo trong 24 giờ qua của cả web, để máy chủ biết khi nào thôi gửi thư.
create or replace function public.gui_bao_loi(ma uuid, b jsonb) returns int
language plpgsql security definer set search_path = '' as $$
declare ai uuid := (select id from public.profiles where id = (select auth.uid())); n int;
begin
  if b is null or (ai is null and ma is null) then raise exception 'du_lieu_sai' using errcode = '22023'; end if;
  select count(*) into n from public.bao_loi where created_at > now() - interval '1 day';
  if n >= 500 or (select count(*) from public.bao_loi where created_at > now() - interval '1 day'
      and case when ai is null then may = ma else user_id = ai end) >= 30 then
    raise exception 'qua_nhieu';
  end if;
  insert into public.bao_loi (user_id, may, exam_id, cau, loai, noi_dung, boi_canh) values (
    ai, case when ai is null then ma end, b->>'de', coalesce(b->>'cau', ''), b->>'loai',
    coalesce(b->>'noi_dung', ''), coalesce(b->>'boi_canh', ''));
  return n + 1;
end $$;
revoke execute on function public.gui_bao_loi(uuid, jsonb) from public, anon, authenticated;
grant execute on function public.gui_bao_loi(uuid, jsonb) to anon, authenticated;
notify pgrst, 'reload schema';

/* ---------- Bài làm để học sinh xem lại ----------
   Kho đã tạo từ trước chỉ cần chạy từ đây đến hết tệp. Chạy lại nhiều lần không mất dữ liệu.
   Chỉ là các câu trả lời em đã chọn, không có ảnh. Khách không đăng nhập thì bài làm chỉ nằm trên máy của em. */
alter table public.results add column if not exists bai jsonb check (pg_column_size(bai) <= 4000);
grant update (bai) on public.results to authenticated;
notify pgrst, 'reload schema';
