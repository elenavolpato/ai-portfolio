<script setup>
import { computed } from "vue"
import ProjectCard from "./ProjectCard.vue"
import ProjectCarousel from "./ProjectCarousel.vue"
import SkillsGrid from "./SkillsGrid.vue"
import ContactCard from "./ContactCard.vue"
import { renderMarkdownLite } from "../utils/markdown.js"

const props = defineProps({
  message: {
    type: Object,
    required: true,
  },
})

const isUser = computed(() => props.message.role === "user")
const html = computed(() => renderMarkdownLite(props.message.text))

// Consecutive `project` blocks (e.g. "list all your projects") are grouped
// into one carousel instead of one card per row; everything else stays 1:1.
const blockGroups = computed(() => {
  const groups = []
  for (const block of props.message.blocks) {
    const last = groups[groups.length - 1]
    if (block.type === "project" && last?.type === "project") {
      last.projects.push(block.data)
    } else if (block.type === "project") {
      groups.push({ type: "project", projects: [block.data] })
    } else {
      groups.push(block)
    }
  }
  return groups
})
</script>

<template>
  <div class="message-row" :class="{ 'is-user': isUser }">
    <div class="bubble" :class="{ 'is-user': isUser, 'is-error': message.error }">
      <div v-if="message.pending" class="typing">
        <span />
        <span />
        <span />
      </div>

      <template v-else>
        <div v-if="message.text" class="bubble-text" v-html="html" />

        <div v-for="(group, i) in blockGroups" :key="i" class="bubble-block">
          <ProjectCarousel v-if="group.type === 'project' && group.projects.length > 1" :projects="group.projects" />
          <ProjectCard v-else-if="group.type === 'project'" :project="group.projects[0]" />
          <SkillsGrid v-else-if="group.type === 'skills'" :groups="group.data.groups" />
          <ContactCard v-else-if="group.type === 'contact'" :contact="group.data" />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.message-row {
  display: flex;
  margin-bottom: 14px;
}

.message-row.is-user {
  justify-content: flex-end;
}

.bubble {
  max-width: 85%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  background: var(--bg-card-soft);
  border: 1px solid var(--border);
}

.bubble.is-user {
  background: linear-gradient(135deg, rgba(255, 107, 91, 0.16), rgba(255, 61, 87, 0.1));
  border-color: rgba(255, 107, 91, 0.28);
}

.bubble.is-error {
  border-color: rgba(255, 107, 91, 0.4);
}

.bubble-text {
  font-size: 0.92rem;
  line-height: 1.55;
  white-space: pre-wrap;
}

.bubble-text :deep(p) {
  margin: 0 0 8px;
}

.bubble-text :deep(p:last-child) {
  margin-bottom: 0;
}

.bubble-text :deep(a) {
  color: var(--light-blue);
}

.typing {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 0;
}

.typing span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-faint);
  animation: typing-bounce 1.2s infinite ease-in-out;
}

.typing span:nth-child(2) {
  animation-delay: 0.15s;
}

.typing span:nth-child(3) {
  animation-delay: 0.3s;
}

@keyframes typing-bounce {
  0%,
  60%,
  100% {
    transform: translateY(0);
    opacity: 0.5;
  }
  30% {
    transform: translateY(-4px);
    opacity: 1;
  }
}
</style>
