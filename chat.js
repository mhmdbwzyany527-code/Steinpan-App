export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { GEMINI_API_KEY, CLIENT_SHARED_SECRET } = process.env;
  if (!GEMINI_API_KEY) {
    return res.status(500).json({ error: "Server missing GEMINI_API_KEY" });
  }

  if (CLIENT_SHARED_SECRET) {
    const clientSecret = req.headers["x-client-secret"];
    if (clientSecret !== CLIENT_SHARED_SECRET) {
      return res.status(401).json({ error: "Unauthorized" });
    }
  }

  let body = {};
  try { body = req.body || {}; } catch {}

  const model = (body.model || "gemini-1.5-flash").toString();
  const message = (body.message || "").toString().slice(0, 8000);
  if (!message) return res.status(400).json({ error: "Empty message" });

  const url = "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) + ":generateContent?key=" + GEMINI_API_KEY;

  try{
    const upstream = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: message }]}]
      })
    });
    const data = await upstream.json();
    return res.status(200).json(data);
  }catch(e){
    return res.status(502).json({ error: "Upstream error", details: e.message });
  }
}
