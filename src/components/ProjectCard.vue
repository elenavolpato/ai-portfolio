<script setup>
defineProps({
  project: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div
    class="project-card"
    v-motion
    :initial="{ opacity: 0, y: 10, scale: 0.96 }"
    :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 280, ease: 'easeOut' } }"
  >
    <div class="project-header">
      <h3>{{ project.name }}</h3>
    </div>
    <p class="project-description">{{ project.description }}</p>

    <div v-if="project.tech?.length" class="project-tech">
      <span v-for="t in project.tech" :key="t" class="tech-tag">{{ t }}</span>
    </div>

    <div v-if="project.live || project.repo" class="project-links">
      <a v-if="project.live" :href="project.live" target="_blank" rel="noopener noreferrer" class="project-link live"> Live demo &rarr; </a>
      <a v-if="project.repo" :href="project.repo" target="_blank" rel="noopener noreferrer" class="project-link"> Source &rarr; </a>
    </div>
  </div>
</template>

<style scoped>
.project-card {
  background: var(--bg-card-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 18px 20px;
  max-width: 460px;
}

.project-header h3 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.project-description {
  margin: 8px 0 0;
  color: var(--text-muted);
  font-size: 0.88rem;
  line-height: 1.5;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}

.tech-tag {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--light-blue);
  background: rgba(255, 107, 91, 0.1);
  border: 1px solid rgba(255, 107, 91, 0.25);
  border-radius: 6px;
  padding: 3px 8px;
}

.project-links {
  display: flex;
  gap: 16px;
  margin-top: 14px;
}

.project-link {
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
  color: var(--text-muted);
  border-bottom: 1px solid transparent;
  transition:
    color 0.15s,
    border-color 0.15s;
}

.project-link:hover {
  color: var(--text);
  border-color: var(--border);
}

.project-link.live {
  color: var(--light-blue);
}
</style>
