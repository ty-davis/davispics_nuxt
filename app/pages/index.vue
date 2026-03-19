<script setup lang="ts">
import { useAlbums } from '~/composables/useAlbums';

const { allAlbums } = useAlbums();

const main_images: string[] = [
  'couple_6-20-2025_small/couple_6-20-2025-1952-small.webp',
  'newborn-0681-small.jpg',
  'couple_6-20-2025_small/couple_6-20-2025-1511-small.webp',
  'newborn-0646-small.jpg',
  'couple_6-20-2025_small/couple_6-20-2025-1449-small.webp',
  'couple_6-20-2025_small/couple_6-20-2025-1381-small.webp',
  'couple_6-20-2025_small/couple_6-20-2025-1656-small.webp',
  'newborn-1007-small.jpg',
]

useHead({
  title: 'Davis Pictures',
  meta: [
    { name: 'description', content: 'Professional photography by Ty & Trish Davis — couples, newborn, family, wedding, graduation & more.' }
  ]
})

useSeoMeta({
  ogTitle: 'Davis Pictures',
  ogDescription: 'Professional photography by Ty & Trish Davis — couples, newborn, family, wedding, graduation, events & more.',
  ogImage: 'https://blob.davispics.com/couple_6-20-2025_small/couple_6-20-2025-1952-small.webp',
  ogUrl: 'https://davispics.com/',
})
</script>
<template>
  <ImageScroll name="" :images="main_images"/>
  <div class="mt-8 py-1 max-w-screen-lg mx-auto">
    <h2 class="text-2xl px-2">About Us</h2>
  </div>
  <hr class="max-w-screen-xl mx-auto"/>
  <div class="max-w-screen-lg mx-auto">
    <AboutContent bw/>
  </div>
  <template v-for="album in allAlbums" :key="album.name">
    <Images :name="album.name" :images="album.images" :to="album.path"/>
  </template>

  <div class="max-w-screen-md mx-auto my-6 flex items-baseline gap-4 justify-center">
    <span>
      Any questions?
    </span>
    <NuxtLink to="/questions">
      <Button> Get an answer </Button>
    </NuxtLink>
  </div>
</template>
