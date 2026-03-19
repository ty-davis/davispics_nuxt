<template>
  <div class="courier-prime-regular min-h-screen">
    <Nav />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
import Nav from '~/components/Nav.vue'

useHead({
  bodyAttrs: { class: 'bg-gray-200' }
})

useSeoMeta({
  ogSiteName: 'Davis Pictures',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
</script>
