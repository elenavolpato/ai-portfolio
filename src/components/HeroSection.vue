<script setup>
import { identity } from "../data/persona.js"

const tags = ["Full-Stack Development", "2 year experience as Frontend developer", "Career Changer", "Freelancer"]
</script>

<template>
  <section class="hero">
    <div class="hero-card">
      <div class="hero-top-line" />

      <div class="hero-content">
        <div class="hero-text">
          <h1
            class="hero-name gradient-text"
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 450, ease: 'easeOut' } }"
          >
            {{ identity.name }}
          </h1>
          <p
            class="hero-role gradient-text"
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 450, delay: 90, ease: 'easeOut' } }"
          >
            {{ identity.role }}
          </p>

          <p
            class="hero-tagline"
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 450, delay: 180, ease: 'easeOut' } }"
          >
            <span class="prompt-sign">$</span>
            <span>from managing live events to making buttons that actually work</span>
          </p>

          <div
            class="hero-tags"
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 450, delay: 270, ease: 'easeOut' } }"
          >
            <template v-for="(tag, i) in tags" :key="tag">
              <span class="tag">{{ tag }}</span>
              <span v-if="i < tags.length - 1" class="dot">&middot;</span>
            </template>
          </div>
        </div>

        <div class="hero-illustration" aria-hidden="true">
          <svg class="hero-illustration-lines" viewBox="0 0 340 300">
            <defs>
              <linearGradient id="line-pink" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ff6ec7" stop-opacity="0.7" />
                <stop offset="100%" stop-color="#ff6ec7" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="line-blue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#4f8dff" stop-opacity="0.7" />
                <stop offset="100%" stop-color="#4f8dff" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="line-teal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#2fd8c9" stop-opacity="0.7" />
                <stop offset="100%" stop-color="#2fd8c9" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path
              class="connector-line"
              d="M 142 46 Q 149 71 161 116"
              fill="none"
              stroke="url(#line-pink)"
              stroke-width="2"
              pathLength="1"
              style="animation-delay: 150ms"
            />
            <path
              class="connector-line"
              d="M 99 113 Q 110 119 139 134"
              fill="none"
              stroke="url(#line-pink)"
              stroke-width="2"
              pathLength="1"
              style="animation-delay: 300ms"
            />
            <path
              class="connector-line"
              d="M 127 180 Q 126 181 141 170"
              fill="none"
              stroke="url(#line-teal)"
              stroke-width="2"
              pathLength="1"
              style="animation-delay: 450ms"
            />
            <path
              class="connector-line"
              d="M 163 247 Q 165 226 168 185"
              fill="none"
              stroke="url(#line-blue)"
              stroke-width="2"
              pathLength="1"
              style="animation-delay: 600ms"
            />
            <path
              class="connector-line"
              d="M 198 46 Q 191 71 179 116"
              fill="none"
              stroke="url(#line-pink)"
              stroke-width="2"
              pathLength="1"
              style="animation-delay: 750ms"
            />
            <path
              class="connector-line"
              d="M 219 113 Q 216 115 198 129"
              fill="none"
              stroke="url(#line-teal)"
              stroke-width="2"
              pathLength="1"
              style="animation-delay: 900ms"
            />
            <path
              class="connector-line"
              d="M 247 180 Q 234 175 203 163"
              fill="none"
              stroke="url(#line-teal)"
              stroke-width="2"
              pathLength="1"
              style="animation-delay: 1050ms"
            />
            <path
              class="connector-line"
              d="M 210 247 Q 200 224 183 182"
              fill="none"
              stroke="url(#line-blue)"
              stroke-width="2"
              pathLength="1"
              style="animation-delay: 1200ms"
            />
          </svg>

          <div class="chip chip-pink chip-float" style="top: 24px; left: 50px; animation-delay: 0s"><span class="chip-dot" />React</div>
          <div class="chip chip-pink chip-float" style="top: 82px; left: 0px; animation-delay: 0.4s"><span class="chip-dot" />Angular</div>
          <div class="chip chip-teal chip-float" style="top: 140px; left: 0px; animation-delay: 0.8s"><span class="chip-dot" />Spring Boot</div>
          <div class="chip chip-blue chip-float" style="top: 198px; left: 50px; animation-delay: 1.2s"><span class="chip-dot" />REST API</div>
          <div class="chip chip-pink chip-float" style="top: 24px; right: 50px; animation-delay: 0.2s"><span class="chip-dot" />Vue 3</div>
          <div class="chip chip-teal chip-float" style="top: 82px; right: 2px; animation-delay: 0.6s"><span class="chip-dot" />TypeScript</div>
          <div class="chip chip-teal chip-float" style="top: 140px; right: 14px; animation-delay: 1s"><span class="chip-dot" />Java</div>
          <div class="chip chip-blue chip-float" style="top: 198px; right: 46px; animation-delay: 1.4s"><span class="chip-dot" />HTML</div>

          <div class="hub">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.2 9.2L21 12L14.2 14.8L12 22L9.8 14.8L3 12L9.8 9.2L12 2Z" fill="white" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  width: 100%;
  padding: 48px 24px 24px;
}

.hero-card {
  position: relative;
  max-width: 1080px;
  margin: 0 auto;
  background: linear-gradient(180deg, var(--bg-card) 0%, var(--bg-card-soft) 100%);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  padding: 48px;
}

.hero-top-line {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, var(--light-blue) 30%, var(--raposinha-pink) 55%, transparent 100%);
}

.hero-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

.hero-text {
  flex: 1 1 auto;
  min-width: 0;
}

.hero-name {
  font-size: clamp(2rem, 5vw, 3.25rem);
  font-weight: 800;
  line-height: 1.05;
  margin: 0;
  letter-spacing: -0.02em;
}

.hero-role {
  margin: 6px 0 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.hero-tagline {
  margin: 24px 0 0;
  font-family: var(--font-mono);
  font-size: 0.95rem;
  color: var(--text-muted);
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.prompt-sign {
  color: var(--light-blue);
  font-weight: 600;
}

.hero-tags {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  font-size: 0.8rem;
  color: var(--text-faint);
}

.tag {
  white-space: nowrap;
}

.dot {
  color: var(--text-faint);
  opacity: 0.6;
}

.hero-illustration {
  position: relative;
  flex: 0 0 300px;
  height: 260px;
}

.hero-illustration-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.hub {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 35% 30%, #ff8a73 0%, var(--raposinha-pink) 70%);
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.1),
    0 0 40px 8px rgba(255, 61, 87, 0.45),
    0 0 80px 20px rgba(178, 62, 150, 0.25);
  animation: hub-pulse 3.2s ease-in-out infinite;
}

@keyframes hub-pulse {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(1);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.1),
      0 0 40px 8px rgba(255, 61, 87, 0.45),
      0 0 80px 20px rgba(178, 62, 150, 0.25);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.06);
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.14),
      0 0 52px 12px rgba(255, 61, 87, 0.6),
      0 0 96px 26px rgba(178, 62, 150, 0.32);
  }
}

.connector-line {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw-line 1.1s ease-out forwards;
}

@keyframes draw-line {
  to {
    stroke-dashoffset: 0;
  }
}

.chip-float {
  animation: chip-float 4.5s ease-in-out infinite;
}

@keyframes chip-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hub,
  .connector-line,
  .chip-float {
    animation: none;
  }
}

.chip {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 500;
  background: var(--bg-card-soft);
  border: 1px solid var(--border);
  color: var(--text-muted);
  white-space: nowrap;
}

.chip-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.chip-pink .chip-dot {
  background: var(--chip-pink);
  box-shadow: 0 0 8px 1px var(--chip-pink);
}

.chip-blue .chip-dot {
  background: var(--chip-blue);
  box-shadow: 0 0 8px 1px var(--chip-blue);
}

.chip-teal .chip-dot {
  background: var(--chip-teal);
  box-shadow: 0 0 8px 1px var(--chip-teal);
}

@media (max-width: 860px) {
  .hero-illustration {
    display: none;
  }

  .hero-content {
    justify-content: flex-start;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 24px 16px 16px;
  }

  .hero-card {
    padding: 28px 20px;
    border-radius: var(--radius-md);
  }
}
</style>
