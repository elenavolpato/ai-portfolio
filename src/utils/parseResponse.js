const BLOCK_RE = /```(project|skills|contact)\s*\n([\s\S]*?)```/g

// Splits a raw Gemini reply into plain conversational text plus any
// ```project / ```skills / ```contact fenced JSON blocks it contains.
export function parseAssistantResponse(raw) {
  const blocks = []
  const text = raw
    .replace(BLOCK_RE, (_match, type, jsonStr) => {
      try {
        const data = JSON.parse(jsonStr.trim())
        blocks.push({ type, data })
      } catch {
        // Malformed JSON from the model — drop the block, keep the text flowing.
      }
      return ''
    })
    .trim()

  return { text, blocks }
}
