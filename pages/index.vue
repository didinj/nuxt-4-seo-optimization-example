<script setup lang="ts">
useSeoMeta({
  title: 'Nuxt 4 SEO Optimization Guide (2026 Edition)',
  description: 'Complete Nuxt 4 SEO guide covering SSR, Core Web Vitals, structured data, and Google Discover.',
  ogTitle: 'Nuxt 4 SEO Optimization Guide',
  ogDescription: 'Rank Nuxt 4 websites on Google and Discover in 2026.',
  ogType: 'article',
  ogImage: 'https://www.example.com/images/nuxt-4-seo-cover.webp',
  twitterCard: 'summary_large_image'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://www.example.com/' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Nuxt 4 SEO Optimization Guide (2026 Edition)",
        "author": { "@type": "Person", "name": "Djamware" },
        "datePublished": "2026-01-01",
        "dateModified": "2026-01-01"
      })
    }
  ]
})
</script>

<template>
  <main>
    <h1>Nuxt 4 SEO Optimization Guide</h1>
    <p>This is a demo Nuxt 4 application showcasing SEO best practices.</p>
  </main>
</template>
