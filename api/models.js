// Tạm thời: thử nhanh các mẫu Gemini (không lộ khoá). Sẽ xoá sau khi chọn xong mẫu.
const C = ['gemini-3.8-flash','gemini-3.7-flash','gemini-3.6-flash','gemini-3.5-flash','gemini-3-flash-preview','gemini-flash-latest','gemma-4-31b-it','gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-flash-lite-latest'];
export default async function handler(req, res) {
  const q = 'Tính tích phân từ 0 đến pi/2 của x*cos(x) dx. Chỉ ghi kết quả.';
  const out = await Promise.all(C.map(async m => {
    const t = Date.now();
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY || '' }, body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: q }] }], generationConfig: { thinkingConfig: { thinkingLevel: 'low' } } }), signal: AbortSignal.timeout(40000) });
      const j = await r.json().catch(() => ({}));
      const txt = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').slice(0, 60);
      return `${m} ${r.status} ${Date.now() - t}ms ${txt || (j.error?.message || '').slice(0, 80)}`;
    } catch (e) { return `${m} ${e.name} ${Date.now() - t}ms`; }
  }));
  res.status(200).json(out);
}
