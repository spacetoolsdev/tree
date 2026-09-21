import { createResolver } from '@nuxt/kit'

const { resolve } = createResolver(import.meta.url)

export default defineNuxtConfig({
    css: [resolve('./app/assets/css/tree.css')],
    i18n: {
        locales: [
            { code: 'pt-BR', language: 'pt-BR', file: 'pt-BR.json' },
            { code: 'en', language: 'en-US', file: 'en-US.json' }
        ]
    }
})