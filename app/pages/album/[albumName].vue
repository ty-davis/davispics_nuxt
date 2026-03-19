<template>
  <div class="max-w-screen-xl mx-auto px-4 py-8">
    <h1 class="text-4xl font-bold text-center mb-8 capitalize">{{ albumName }}</h1>
    <div v-if="error" class="text-center text-red-500">
      <p>{{ error }}</p>
    </div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div v-for="(image, index) in images" :key="index" class="group overflow-hidden rounded-lg shadow-lg">
        <Image :src="`https://blob.davispics.com/${image.name}`" 
               :alt="`${albumName} image ${index + 1}`"
               preview 
               imageClass="object-cover"
               :class="[
                 'w-full h-full transform group-hover:scale-110 transition-transform duration-300 ease-in-out', 
                 { 'filter grayscale': image.bw }
               ]" />
      </div>
    </div>
     <div class="text-center mt-8">
      <NuxtLink to="/">
        <Button> Back to Home </Button>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAlbums } from '~/composables/useAlbums';

const route = useRoute();
const { allAlbums } = useAlbums();

const albumData = computed(() => allAlbums[(route.params.albumName as string).toLowerCase()])
const albumName = computed(() => albumData.value?.name ?? '')
const images = computed(() => albumData.value?.images ?? [])
const error = computed(() => !albumData.value ? `The album "${route.params.albumName}" was not found.` : null)

useHead(() => ({
  title: albumName.value ? `${albumName.value} — Davis Pictures` : 'Album — Davis Pictures'
}))

useSeoMeta({
  description: albumName.value ? `Browse the ${albumName.value} photography portfolio by Davis Pictures.` : '',
  ogTitle: albumName.value ? `${albumName.value} — Davis Pictures` : 'Album — Davis Pictures',
  ogDescription: albumName.value ? `Browse the ${albumName.value} photography portfolio by Davis Pictures.` : '',
  ogImage: albumData.value?.thumbnail ? `https://blob.davispics.com/${albumData.value.thumbnail}` : 'https://blob.davispics.com/couple_6-20-2025_small/couple_6-20-2025-1952-small.webp',
  ogUrl: `https://davispics.com/album/${route.params.albumName}`,
})
</script>
