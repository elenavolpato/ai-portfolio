<script setup>
import { ref } from "vue"

const props = defineProps({
  prompts: {
    type: Array,
    default: () => ["Who is she?", "Projects?", "Skills?", "What did she study?", "Contact info?"],
  },
})

const emit = defineEmits(["select"])

const remaining = ref([...props.prompts])

function choose(prompt) {
  remaining.value = remaining.value.filter((p) => p !== prompt)
  emit("select", prompt)
}
</script>

<template>
  <TransitionGroup v-if="remaining.length" tag="div" name="chip" class="prompts">
    <button v-for="prompt in remaining" :key="prompt" type="button" class="prompt-chip" @click="choose(prompt)">
      {{ prompt }}
    </button>
  </TransitionGroup>
</template>

<style scoped>
.prompts {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0 20px 12px;
}

.prompt-chip {
  background: var(--bg-card-soft);
  border: 1px solid var(--border);
  color: var(--text-muted);
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 0.82rem;
  cursor: pointer;
  transition:
    border-color 0.15s,
    color 0.15s,
    background 0.15s,
    transform 0.15s;
}

.prompt-chip:hover {
  border-color: var(--light-blue);
  color: var(--text);
  background: rgba(255, 107, 91, 0.08);
  transform: translateY(-2px) scale(1.03);
}

.prompt-chip:active {
  transform: translateY(-1px) scale(0.98);
}

.chip-enter-active,
.chip-leave-active {
  transition:
    opacity 200ms ease,
    transform 200ms ease;
}

.chip-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

.chip-leave-to {
  opacity: 0;
  transform: scale(0.85);
}

.chip-leave-active {
  position: absolute;
}

.chip-move {
  transition: transform 200ms ease;
}

@media (max-width: 640px) {
  .prompts {
    padding: 0 14px 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .prompt-chip {
    transition:
      border-color 0.15s,
      color 0.15s,
      background 0.15s;
  }

  .prompt-chip:hover {
    transform: none;
  }

  .chip-enter-active,
  .chip-leave-active,
  .chip-move {
    transition: none;
  }
}
</style>
