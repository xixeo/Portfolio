/** ✏️ Vue 생성 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

/** ✏️ Vuetify Plugins (i18n, vuetify) */
import vuetifyPlugins from './plugin/vuetify'

/** ✏️ SVG Icon */
import SvgIcon from '@/components/svgicon/SvgIcon.vue'

/** ✏️ Common Components */
import iComponents from "@/components/index"

/** ✏️ RealGrid css */
import '@/assets/style/components/grid.scss'


const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(vuetifyPlugins.i18n)
app.use(vuetifyPlugins.vuetify)
app.use(iComponents)
app.component(`svg-icon`, SvgIcon)
app.mount('#app')