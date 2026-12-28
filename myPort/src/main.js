import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { trackVisits } from '@/services/visits'
import '@/assets/style/index.scss'

trackVisits(router)
createApp(App).use(router).mount('#app')
