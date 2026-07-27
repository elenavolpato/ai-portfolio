import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { MotionPlugin } from '@vueuse/motion'
import './style.css'
import App from './App.vue'

createApp(App).use(createPinia()).use(MotionPlugin).mount('#app')
