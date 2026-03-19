import tailwindcss from '@tailwindcss/vite'
import Noir from './app/Noir'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  site: {
    url: 'https://davispics.com',
    name: 'Davis Pictures',
  },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  modules: ['@primevue/nuxt-module', '@nuxtjs/sitemap'],

  sitemap: {
    exclude: ['/upload'],
  },

  primevue: {
    options: {
      theme: {
        preset: Noir,
        options: {
          prefix: 'p',
          darkModeSelector: '.p-dark',
          cssLayer: false,
        },
      },
      pt: {
        Toast: {
          root: { class: ['max-w-none !w-[90vw] sm:!w-128'] },
          message: { class: ['w-[90vw] sm:w-auto', 'sm:w-[25rem]'] },
        },
      },
    },
  },

  runtimeConfig: {
    public: {
      recaptchaSiteKey: '',
      apiUrl: '',
    },
  },

  nitro: {
    prerender: {
      routes: [
        '/',
        '/about',
        '/book',
        '/questions',
        '/album/Couples',
        '/album/Newborn',
        '/album/Graduation',
        '/album/Family',
        '/album/Wedding',
        '/album/Events',
        '/album/Misc',
        '/art2450/project2',
        '/art2450/project3',
      ],
    },
  },

  routeRules: {
    '/upload': { prerender: false },
  },
})
