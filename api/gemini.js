const MODEL = "gemini-3.5-flash-lite"
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" })
    return
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    res.status(500).json({ error: "Missing GEMINI_API_KEY" })
    return
  }

  try {
    const geminiRes = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify(req.body),
    })

    const data = await geminiRes.json()
    res.status(geminiRes.status).json(data)
  } catch {
    res.status(502).json({ error: "Failed to reach Gemini API" })
  }
}
