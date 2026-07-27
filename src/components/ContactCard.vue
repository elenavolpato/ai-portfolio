<script setup>
defineProps({
  contact: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div
    class="contact-card"
    v-motion
    :initial="{ opacity: 0, y: 10, scale: 0.96 }"
    :enter="{ opacity: 1, y: 0, scale: 1, transition: { duration: 280, ease: 'easeOut' } }"
  >
    <h4>Let's talk</h4>
    <ul class="contact-list">
      <li v-if="contact.email">
        <span class="contact-label">Email</span>
        <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
      </li>
      <li v-if="contact.site">
        <span class="contact-label">Site</span>
        <a :href="contact.site" target="_blank" rel="noopener noreferrer">{{ contact.site.replace(/^https?:\/\//, "") }}</a>
      </li>
      <li v-if="contact.linkedin">
        <span class="contact-label">LinkedIn</span>
        <a :href="contact.linkedin" target="_blank" rel="noopener noreferrer">Profile &rarr;</a>
      </li>
      <li v-if="contact.github">
        <span class="contact-label">GitHub</span>
        <a :href="contact.github" target="_blank" rel="noopener noreferrer">Profile &rarr;</a>
      </li>
    </ul>

    <a v-if="contact.resumeUrl" :href="contact.resumeUrl" download class="resume-btn"> Download resume </a>
  </div>
</template>

<style scoped>
.contact-card {
  background: var(--bg-card-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 18px 20px;
  max-width: 400px;
}

.contact-card h4 {
  margin: 0 0 12px;
  font-size: 0.95rem;
  font-weight: 700;
}

.contact-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.contact-list li {
  display: flex;
  align-items: baseline;
  gap: 10px;
  font-size: 0.86rem;
}

.contact-label {
  color: var(--text-faint);
  min-width: 66px;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.contact-list a {
  color: var(--light-blue);
  text-decoration: none;
}

.contact-list a:hover {
  text-decoration: underline;
}

.resume-btn {
  display: inline-block;
  margin-top: 16px;
  background: var(--gradient-accent);
  color: #fff;
  font-weight: 600;
  font-size: 0.84rem;
  text-decoration: none;
  padding: 9px 16px;
  border-radius: 999px;
}
</style>
