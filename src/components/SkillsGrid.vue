<script setup>
defineProps({
  groups: {
    type: Array,
    required: true,
  },
})

const categoryColor = {
  Frontend: "var(--chip-pink)",
  Backend: "var(--chip-blue)",
  Database: "var(--chip-teal)",
  Other: "var(--light-blue)",
}
</script>

<template>
  <div
    class="skills-grid"
    v-motion
    :initial="{ opacity: 0, y: 10, scale: 0.96 }"
    :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 280, ease: 'easeOut' } }"
  >
    <div v-for="group in groups" :key="group.category" class="skills-group">
      <h4 class="skills-category">{{ group.category }}</h4>
      <div class="skills-chips">
        <span v-for="item in group.items" :key="item" class="skill-chip" :style="{ '--dot': categoryColor[group.category] || 'var(--light-blue)' }">
          <span class="skill-dot" />{{ item }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skills-grid {
  background: var(--bg-card-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 18px 20px;
  max-width: 460px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skills-category {
  margin: 0 0 8px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-faint);
}

.skills-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.82rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 6px 12px;
  color: var(--text);
}

.skill-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dot);
  box-shadow: 0 0 6px 0 var(--dot);
  flex-shrink: 0;
}
</style>
