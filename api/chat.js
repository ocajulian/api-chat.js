export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Use POST" });
  }

  try {
    const { message } = req.body || {};
    if (!message) {
      return res.status(400).json({ error: "Missing message" });
    }

    // 1) URL de tu backend real (ideal: Supabase Edge Function)
    const BACKEND_URL = process.env.BRKR_BACKEND_URL;

    if (!BACKEND_URL) {
      return res.status(500).json({
        error: "Missing BRKR_BACKEND_URL env var in Vercel",
      });
    }

    // 2) Llamamos a tu backend
    const r = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    const data = await r.json().catch(() => ({}));

    // Esperamos que tu backend devuelva algo como { reply: "..." }
    // Si devuelve otro formato, lo ajustamos en el siguiente paso.
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: "Server error", details: String(e) });
  }
}
