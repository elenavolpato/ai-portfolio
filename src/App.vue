<script setup>
import HeroSection from "./components/HeroSection.vue"
import ChatWindow from "./components/ChatWindow.vue"
</script>

<template>
  <HeroSection />
  <ChatWindow />
  <p>built by <a href="https://raposinha.dev" target="_blank">raposinha.dev</a></p>
</template>

<style scoped>
p {
  color: var(--raposinha-pink);
  font-family: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  text-align: center;
}
</style>
