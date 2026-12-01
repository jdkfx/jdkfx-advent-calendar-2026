import { createApp } from 'vue'
import 'github-markdown-css/github-markdown-light.css'
import './style.css'
import App from './App.vue'
import router from './router'

createApp(App).use(router).mount('#app')
