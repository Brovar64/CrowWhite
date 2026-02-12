import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from './App.vue'

import ru from './locales/ru.json'
import en from './locales/en.json'
import pl from './locales/pl.json'

const i18n = createI18n({
    legacy: false, // you must set `false`, to use Composition API
    locale: 'ru', // set locale
    fallbackLocale: 'en', // set fallback locale
    messages: {
        ru,
        en,
        pl
    }
})

const app = createApp(App)
app.use(createPinia())
app.use(i18n)
app.mount('#app')
