// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-03-01',
  devtools: { enabled: true },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      title: 'Mridul Barman',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { hid: 'description', name: 'description', content: 'Portfolio of Mridul Barman' },
        { name: 'author', content: 'Mridul Barman' }
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 rx=%2220%22 fill=%22%23101010%22/><path fill=%22%23fafafa%22 d=%22M15 77V23h15l20 26 20-26h15v54H68V48L50 71 32 48v29z%22/></svg>'
        }
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  // Nitro's timing plugin generates a relative import that breaks nested Vue shims.
  nitro: { timing: false },
  modules: [
    '@nuxt/image'
  ]
})
