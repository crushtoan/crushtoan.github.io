// Kho đăng nhập và điểm (Supabase). Hai giá trị này CÔNG KHAI được: dữ liệu được khoá bằng quyền trong supabase-setup.sql.
// Có thể điền thẳng vào đây, hoặc đặt biến SUPABASE_URL và SUPABASE_ANON_KEY trên Vercel. KHÔNG bao giờ dùng khoá secret / service_role.
const URL_CONG_KHAI = 'https://lgsyulitblvevsnpsxpf.supabase.co';
const KEY_CONG_KHAI = 'sb_publishable_byzo0u5SIaCxm3CGouQINg_lAztwR1m';
export const supabase = {
  url: (process.env.SUPABASE_URL || URL_CONG_KHAI).trim().replace(/\/+$/, ''),
  key: (process.env.SUPABASE_ANON_KEY || KEY_CONG_KHAI).trim(),
};
