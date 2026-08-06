import { callGemini } from "./_gemini.js"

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
    const { status, data } = await callGemini(req.body, apiKey)
    res.status(status).json(data)
  } catch {
    res.status(502).json({ error: "Failed to reach Gemini API" })
  }
}
