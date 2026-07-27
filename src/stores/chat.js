import { defineStore } from 'pinia'
import { identity } from '../data/persona.js'
import { sendChatMessage } from '../services/gemini.js'
import { parseAssistantResponse } from '../utils/parseResponse.js'

const MAX_MESSAGES = 40
let nextId = 1

function makeMessage(role, text, extra = {}) {
  return { id: nextId++, role, text, blocks: [], pending: false, error: false, ...extra }
}

export const useChatStore = defineStore('chat', {
  state: () => ({
    messages: [
      makeMessage(
        'assistant',
        `Hey, I'm ${identity.name.split(' ')[0]} — well, an AI version of her. Ask me who she is, what she's built, her skills, or how to get in touch.`
      ),
    ],
    pending: false,
  }),

  actions: {
    async sendMessage(rawText) {
      const text = rawText.trim()
      if (!text || this.pending) return

      this.messages.push(makeMessage('user', text))
      const placeholder = makeMessage('assistant', '', { pending: true })
      this.messages.push(placeholder)
      const id = placeholder.id
      this.pending = true
      this._trim()

      try {
        const history = this.messages
          .filter((m) => !m.pending)
          .map((m) => ({ role: m.role, text: m.text }))
        const raw = await sendChatMessage(history)
        const { text: cleanText, blocks } = parseAssistantResponse(raw)
        this._updateMessage(id, { text: cleanText, blocks, pending: false })
      } catch (err) {
        this._updateMessage(id, {
          text: err?.friendly ?? "Something went wrong — mind trying again?",
          pending: false,
          error: true,
        })
      } finally {
        this.pending = false
      }
    },

    _updateMessage(id, patch) {
      // Look the message up through the reactive array (not the plain object
      // captured in a closure) so Vue's reactivity actually picks up the change.
      const target = this.messages.find((m) => m.id === id)
      if (target) Object.assign(target, patch)
    },

    _trim() {
      const overflow = this.messages.length - MAX_MESSAGES
      if (overflow > 0) this.messages.splice(0, overflow)
    },
  },
})
