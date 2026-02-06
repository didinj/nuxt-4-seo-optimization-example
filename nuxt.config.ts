export default defineNuxtConfig({
  ssr: true,

  app: {
    head: {
      titleTemplate: '%s – Djamware',
      meta: [
        { name: 'robots', content: 'index, follow, max-image-preview:large' }
      ]
    }
  },

  routeRules: {
    '/dashboard/**': { ssr: false },
    '/blog/**': { prerender: true }
  },

  sitemap: {
    hostname: 'https://www.example.com'
  },

  robots: {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api', '/dashboard'] }
    ]
  }
})
