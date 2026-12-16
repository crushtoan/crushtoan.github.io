// Tạm thời: liệt kê tên các mẫu Gemini dùng được (không lộ khoá). Sẽ xoá sau khi chọn xong mẫu.
export default async function handler(req, res) {
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY || '' } });
  const j = await r.json().catch(() => ({}));
  res.status(200).json((j.models || []).filter(m => (m.supportedGenerationMethods || []).includes('generateContent')).map(m => m.name.replace('models/', '') + ' | ' + (m.displayName || '')));
}
