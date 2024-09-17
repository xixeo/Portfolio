// Vuetify
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

/** ✏️ 테마 추가  */
import theme from '@/assets/theme/theme'
/** ✏️ CSS 추가  */
import '@/assets/style/index.scss'
/** ✏️ 다국어 메세지 추가  */
import { createVueI18nAdapter } from 'vuetify/locale/adapters/vue-i18n'
import { createI18n, useI18n } from 'vue-i18n'
import { ko, en } from "vuetify/locale";
import localeMessages from '@/i18n/index'
const messages = {
  ko: {
    ...localeMessages.ko,
    $vuetify: ko,
  },
  en: {
    ...localeMessages.en,
    $vuetify: en,
  }
}
/** ✏️ create i18n  */
const i18n = createI18n({
  legacy: false,
  locale: 'ko',
  fallbackLocale: 'en',
  messages,
  silentTranslationWarn: true
})
/** ✏️ create vuetify  */
const vuetify = createVuetify({
  components,
  directives,
  icons:{
    defaultSet: 'mdi'
  },
  locale: {
    adapter: createVueI18nAdapter({ i18n, useI18n }, { useScope: "global" })
  },
  theme: theme,
  styles: {
    configFile: 'src/assets/style/vuetify/setting.scss'
  }
})
/** ✏️ plugin setting  */
const vuetifyPlugins = {
  vuetify: vuetify,
  i18n: i18n
}
export default vuetifyPlugins