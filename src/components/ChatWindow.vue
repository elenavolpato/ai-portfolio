<script setup>
import { ref, nextTick, watch } from "vue"
import { useChatStore } from "../stores/chat.js"
import ChatMessage from "./ChatMessage.vue"
import SuggestedPrompts from "./SuggestedPrompts.vue"

const chat = useChatStore()
const input = ref("")
const scrollEl = ref(null)

async function scrollToBottom() {
  await nextTick()
  if (scrollEl.value) {
    scrollEl.value.scrollTop = scrollEl.value.scrollHeight
  }
}

watch(() => chat.messages.length, scrollToBottom)
watch(() => chat.messages[chat.messages.length - 1]?.text, scrollToBottom)

function submit() {
  const text = input.value
  input.value = ""
  chat.sendMessage(text)
}

function selectPrompt(prompt) {
  chat.sendMessage(prompt)
}
</script>

<template>
  <section class="chat-section">
    <div class="chat-card">
      <div class="chat-header">
        <span class="status-dot" />
        <span>Ask me anything</span>
      </div>

      <div ref="scrollEl" class="chat-messages">
        <TransitionGroup tag="div" name="message">
          <ChatMessage v-for="m in chat.messages" :key="m.id" :message="m" />
        </TransitionGroup>
      </div>

      <SuggestedPrompts @select="selectPrompt" />

      <form class="chat-input-row" @submit.prevent="submit">
        <input v-model="input" type="text" placeholder="Ask about her projects, skills, or how to reach her..." :disabled="chat.pending" autocomplete="off" />
        <button type="submit" :disabled="chat.pending || !input.trim()" aria-label="Send message">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M4 12L20 4L13 20L11 13L4 12Z" fill="currentColor" />
          </svg>
        </button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.chat-section {
  width: 100%;
  padding: 0 24px 48px;
}

.chat-card {
  max-width: 1080px;
  margin: 0 auto;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chat-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-soft);
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-muted);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #3ddc84;
  box-shadow: 0 0 8px 1px #3ddc84;
}

.chat-messages {
  flex: 1 1 auto;
  min-height: 320px;
  max-height: 480px;
  overflow-y: auto;
  padding: 20px 20px 4px;
  scroll-behavior: smooth;
}

.message-enter-active {
  transition:
    opacity 320ms ease,
    transform 320ms ease;
}

.message-enter-from {
  opacity: 0;
  transform: translateY(14px);
}

.message-move {
  transition: transform 320ms ease;
}

@media (prefers-reduced-motion: reduce) {
  .message-enter-active,
  .message-move {
    transition: none;
  }
}

.chat-input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 20px;
  border-top: 1px solid var(--border-soft);
}

.chat-input-row input {
  flex: 1 1 auto;
  background: var(--bg-card-soft);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 12px 18px;
  color: var(--text);
  font-size: 0.92rem;
  outline: none;
  transition: border-color 0.15s;
}

.chat-input-row input:focus {
  border-color: var(--light-blue);
}

.chat-input-row input::placeholder {
  color: var(--text-faint);
}

.chat-input-row button {
  flex: 0 0 auto;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background: var(--gradient-accent);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    opacity 0.15s,
    transform 0.1s;
}

.chat-input-row button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.chat-input-row button:not(:disabled):active {
  transform: scale(0.94);
}

@media (max-width: 640px) {
  .chat-section {
    padding: 0 16px 32px;
  }

  .chat-card {
    border-radius: var(--radius-md);
  }

  .chat-messages {
    min-height: 260px;
    max-height: 60vh;
  }
}
</style>
