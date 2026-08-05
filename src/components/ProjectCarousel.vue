<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from "vue"
import ProjectCard from "./ProjectCard.vue"

const props = defineProps({
  projects: {
    type: Array,
    required: true,
  },
})

const trackEl = ref(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)

function updateArrows() {
  const el = trackEl.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 4
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function scrollByCard(direction) {
  const el = trackEl.value
  if (!el) return
  const card = el.querySelector(".carousel-item")
  const amount = (card?.offsetWidth ?? 260) + 14
  el.scrollBy({ left: direction * amount, behavior: "smooth" })
}

onMounted(async () => {
  await nextTick()
  updateArrows()
  window.addEventListener("resize", updateArrows)
})

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateArrows)
})
</script>

<template>
  <div class="carousel">
    <div class="carousel-track" ref="trackEl" @scroll="updateArrows">
      <div v-for="project in projects" :key="project.id ?? project.name" class="carousel-item">
        <ProjectCard :project="project" />
      </div>
    </div>

    <button v-if="canScrollLeft" type="button" class="carousel-arrow left" aria-label="Scroll projects left" @click="scrollByCard(-1)">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <button v-if="canScrollRight" type="button" class="carousel-arrow right" aria-label="Scroll projects right" @click="scrollByCard(1)">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M9 6L15 12L9 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>

    <div class="carousel-fade left" :class="{ visible: canScrollLeft }" />
    <div class="carousel-fade right" :class="{ visible: canScrollRight }" />
  </div>
</template>

<style scoped>
.carousel {
  position: relative;
}

.carousel-track {
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scroll-behavior: smooth;
  padding: 4px 2px 8px;
  scrollbar-width: none;
}

.carousel-track::-webkit-scrollbar {
  display: none;
}

.carousel-item {
  flex: 0 0 260px;
  scroll-snap-align: start;
}

.carousel-item :deep(.project-card) {
  max-width: none;
  height: 100%;
}

.carousel-fade {
  position: absolute;
  top: 0;
  bottom: 8px;
  width: 36px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s;
}

.carousel-fade.visible {
  opacity: 1;
}

.carousel-fade.left {
  left: 0;
  background: linear-gradient(90deg, var(--bg-card-soft) 0%, transparent 100%);
}

.carousel-fade.right {
  right: 0;
  background: linear-gradient(270deg, var(--bg-card-soft) 0%, transparent 100%);
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  transition:
    background 0.15s,
    transform 0.15s;
}

.carousel-arrow:hover {
  background: var(--bg-card-soft);
  transform: translateY(-50%) scale(1.08);
}

.carousel-arrow.left {
  left: 4px;
}

.carousel-arrow.right {
  right: 4px;
}

@media (max-width: 640px) {
  .carousel-item {
    flex-basis: 220px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .carousel-track {
    scroll-behavior: auto;
  }
}
</style>
